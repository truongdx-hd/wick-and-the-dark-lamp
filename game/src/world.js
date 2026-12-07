// The rules of the harbour: what can be clicked, what each click does, what Wick carries.
// Pure data and functions, no drawing: the same state can be replayed by a test or a screenshot script.

export const SCENE = { width: 1280, height: 360, walkMin: 296, walkMax: 340, walkLeft: 40, walkRight: 1180 };

export const ITEMS = {
  matches: { name: 'Matchbox', look: 'Dry, and still rattling with matches. Somebody kept it out of the spray.' },
  fish: { name: 'Dried herring', look: 'Stiff as a boot and twice as salty. A cat would call it a feast.' },
  key: { name: 'Brass key', look: 'Heavy, green at the edges, stamped with a tiny lighthouse.' },
};

// Hotspots: where to stand, where the clickable box is, and a label for the hover tag.
export const SPOTS = {
  net: { label: 'Drying net', x: 96, stand: 190, box: [60, 150, 190, 290] },
  crate: { label: 'Salt crate', x: 520, stand: 520, box: [470, 262, 580, 336] },
  cat: { label: 'Captain Biscuit', x: 790, stand: 735, box: [745, 250, 850, 318] },
  door: { label: 'Lighthouse door', x: 1085, stand: 1010, box: [1048, 236, 1124, 336] },
  lamp: { label: 'The lamp', x: 1085, stand: 1010, box: [1040, 58, 1130, 118] },
};

export function newGame() {
  return {
    flags: { gotFish: false, gotMatches: false, catGone: false, gotKey: false, doorOpen: false, lit: false },
    inventory: [],
    selected: null,
    wick: { x: 150, y: 318, face: 1, walking: false },
    target: null, // { x, spot }
    line: { who: 'Wick', text: 'The harbour lamp has been dark for three nights. Somebody has to light it.', ttl: 6 },
    time: 0,
    ending: 0,
  };
}

function say(g, who, text) { g.line = { who, text, ttl: 3.4 + text.length * 0.045 }; }
function give(g, id) { if (!g.inventory.includes(id)) g.inventory.push(id); }
function take(g, id) { g.inventory = g.inventory.filter((i) => i !== id); if (g.selected === id) g.selected = null; }

export function spotAt(g, x, y) {
  for (const [id, s] of Object.entries(SPOTS)) {
    if (id === 'lamp' && !g.flags.doorOpen) continue;
    if (id === 'cat' && g.flags.catGone && !g.flags.gotKey) { if (inBox(x, y, [760, 290, 830, 330])) return 'cat'; continue; }
    if (id === 'cat' && g.flags.gotKey) continue;
    if (inBox(x, y, s.box)) return id;
  }
  return null;
}
const inBox = (x, y, b) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3];

export function labelFor(g, id) {
  if (id === 'cat' && g.flags.catGone) return 'Brass key';
  return SPOTS[id].label;
}

/** Click on the scene: walk to the hotspot, then act. */
export function clickScene(g, x, y) {
  if (g.ending) return;
  const id = spotAt(g, x, y);
  if (id) { g.target = { x: SPOTS[id].stand, spot: id }; return; }
  g.target = { x: Math.max(SCENE.walkLeft, Math.min(SCENE.walkRight, x)), spot: null };
  if (g.selected) g.selected = null;
}

export function clickItem(g, id) {
  if (g.ending) return;
  if (g.selected === id) { g.selected = null; say(g, 'Wick', ITEMS[id].look); return; }
  g.selected = id;
}

/** Called when Wick reaches a hotspot: the rules of every interaction live here. */
export function interact(g, id) {
  const sel = g.selected, f = g.flags;
  if (id === 'net') {
    if (sel) { say(g, 'Wick', 'The net has no use for that. It is mostly holes.'); return; }
    if (!f.gotFish) { f.gotFish = true; give(g, 'fish'); say(g, 'Wick', 'A herring, dried hard as slate. The fisherman will not miss one.'); }
    else say(g, 'Wick', 'Just net now. Gulls have had the rest.');
  } else if (id === 'crate') {
    if (sel) { say(g, 'Wick', 'It already has a lid. It does not need my ' + ITEMS[sel].name.toLowerCase() + '.'); return; }
    if (!f.gotMatches) { f.gotMatches = true; give(g, 'matches'); say(g, 'Wick', 'Under the salt: a dry matchbox. Now we are getting somewhere.'); }
    else say(g, 'Wick', 'Salt, and a faint smell of mackerel.');
  } else if (id === 'cat') {
    if (f.catGone) {
      if (!f.gotKey) { f.gotKey = true; give(g, 'key'); say(g, 'Wick', 'The lighthouse key, warm from a cat. Thank you, Captain.'); }
      return;
    }
    if (sel === 'fish') { f.catGone = true; take(g, 'fish'); say(g, 'Captain Biscuit', 'Mrrow. (He lifts off the stone with the herring. Something brass glints where he sat.)'); }
    else if (sel) say(g, 'Captain Biscuit', 'Mrrp. (He is not interested in your ' + ITEMS[sel].name.toLowerCase() + '.)');
    else say(g, 'Wick', 'Captain Biscuit will not budge. There is a glint of brass under him. He wants a bribe.');
  } else if (id === 'door') {
    if (f.doorOpen) { say(g, 'Wick', 'The stairs are open. Up to the lamp!'); return; }
    if (sel === 'key') { f.doorOpen = true; take(g, 'key'); say(g, 'Wick', 'It turns with a groan. The stair beyond smells of old oil and rain.'); }
    else if (sel) say(g, 'Wick', 'That will not open a lock.');
    else say(g, 'Wick', 'Locked, and the keyhole is shaped like a tiny lighthouse.');
  } else if (id === 'lamp') {
    if (sel === 'matches') { f.lit = true; take(g, 'matches'); g.ending = 0.001; say(g, 'Wick', 'One match, one wick, one very long breath.'); }
    else if (sel) say(g, 'Wick', 'The lamp wants a flame, not that.');
    else say(g, 'Wick', 'The great wick is cold and dry. I need a light.');
  }
}

export function step(g, dt) {
  g.time += dt;
  if (g.line && (g.line.ttl -= dt) <= 0) g.line = null;
  if (g.ending) g.ending += dt;
  const w = g.wick;
  if (!g.target) { w.walking = false; return; }
  const dx = g.target.x - w.x;
  if (Math.abs(dx) < 4) {
    w.walking = false; const spot = g.target.spot; g.target = null;
    if (spot) { w.face = SPOTS[spot].x >= w.x ? 1 : -1; interact(g, spot); }
    return;
  }
  w.walking = true; w.face = dx > 0 ? 1 : -1;
  w.x += Math.sign(dx) * Math.min(Math.abs(dx), 210 * dt);
  w.y = 318 + Math.sin(g.time * 9) * 1.5;
}
