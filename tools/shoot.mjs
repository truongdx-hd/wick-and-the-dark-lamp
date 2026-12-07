// Plays the real game with real mouse events and takes the screenshots (1280x480, real renders).
import path from 'node:path';
import { openCabin, pause } from './cabin-driver.mjs';
const out = path.resolve(import.meta.dirname, '..', 'screenshots');
const cabin = await openCabin({ width: 1280, height: 480 });
const shoot = async (name) => { let q = 90, size; do { size = await cabin.shoot(path.join(out, name), q); q -= 4; } while (size > 250000); console.log(name, size, q + 4); };
const at = (x, y, type = 'mousedown') => cabin.js(`(() => { const c = document.getElementById('stage'), r = c.getBoundingClientRect(); const e = (t) => c.dispatchEvent(new MouseEvent(t, { clientX: r.left + ${x} * r.width / 1280, clientY: r.top + ${y} * r.height / 480, bubbles: true })); e('mousemove'); ${type === 'move' ? '' : "e('mousedown');"} })()`);
const walkTo = async (x, y, ms) => { await at(x, y); await pause(ms); };
await cabin.open();
// 1. opening: the harbour at dusk, cat on his stone, cursor over the cat
await at(790, 270, 'move'); await pause(1500); await shoot('1-harbour.jpg');
// 2. the crate: matches in pocket, fish from the net
await walkTo(126, 220, 1800); await walkTo(525, 300, 2500); await at(300, 300, 'move'); await walkTo(525, 300, 300); await pause(2800); await shoot('2-crate.jpg');
// 3. the cat: bribe with the fish
await walkTo(790, 280, 2600); await pause(600);
await cabin.js(`window.__game.state.selected='fish'`); await at(790, 280); await pause(5000);
await cabin.js(`window.__game.state.selected=null`); await at(790, 300); await pause(1500); await shoot('3-cat.jpg');
// 4. the key opens the door; matches light the lamp
await at(790, 300); await pause(4000); await walkTo(1085, 290, 1000);
await cabin.js(`window.__game.state.selected='key'`); await at(1085, 290); await pause(4800);
await at(1085, 90, 'move'); await cabin.js(`window.__game.state.selected='matches'`); await at(1085, 90); await pause(1500); await shoot('4-lit.jpg'); await pause(3000); await shoot('5-end-card.jpg');
console.log(await cabin.js(`JSON.stringify(window.__game.state.flags)`), cabin.problems);
await cabin.close();
