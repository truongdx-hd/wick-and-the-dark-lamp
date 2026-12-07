// The rules of the harbour: what each click does and what Wick carries. No drawing here.
import { VIEW, ROOMS } from './layout.js';
import { WATERS, newLens, turnLens, aimSafe, LOG_LINE } from './lens.js';
import { topicAnswer } from './topics.js';
import { ITEMS, marrowSays } from './dialogue.js';
import { newLock, turnDial, SYMBOL_NAMES, dialSymbol, dialRight } from './lock.js';

export function newGame() {
  return {
    flags: { met: false, askedFirst: false, scolded: false, gotFish: false, gotOil: false, catGone: false, gotKey: false, gaveMatches: false, doorOpen: false, filled: false, lit: false, askedBoy: false, askedCat: false, readLog: false },
    room: 'quay', talking: false, aim: newLens(),
    inventory: [], selected: null, lock: newLock(), target: null, time: 0, ending: 0,
    wick: { x: 210, face: 1, walking: false },
    line: { who: 'Wick', text: 'Three nights the harbour lamp has been dark. Marrow will know why.' },
  };
}

const say = (g, text, who = 'Wick') => { g.line = { who, text }; };
const give = (g, id) => { if (!g.inventory.includes(id)) g.inventory.push(id); };
const spend = (g, id) => { g.inventory = g.inventory.filter((i) => i !== id); g.selected = null; };

export function hotspotVisible(g, id) {
  if (id === 'cat') return !g.flags.gotKey;
  return true;
}

export function hotspotAt(g, x, y) {
  return Object.keys(ROOMS[g.room]).find((id) => {
    const [x0, y0, x1, y1] = ROOMS[g.room][id].box;
    return hotspotVisible(g, id) && x >= x0 && x <= x1 && y >= y0 && y <= y1;
  }) ?? null;
}

export function hotspotLabel(g, id) {
  return id === 'cat' && g.flags.catGone ? 'Brass key' : ROOMS[g.room][id].label;
}

/** The words by the cursor: what a click would do right now. */
export function verbFor(g, id) {
  if (g.selected) return `Use ${ITEMS[g.selected].name} on ${hotspotLabel(g, id)}`;
  if (id === 'marrow') return 'Talk to Marrow';
  if (id === 'cat' && g.flags.catGone) return 'Take the brass key';
  if (id === 'crank') return 'Turn the lens';
  if (id === 'log') return 'Read his logbook';
  if (id === 'stair') return 'Climb down';
  if (id === 'door' && g.flags.doorOpen) return 'Climb the stair';
  return `Look at ${hotspotLabel(g, id)}`;
}

export function clickScene(g, x, y) {
  if (g.ending) return;
  const id = hotspotAt(g, x, y);
  g.talking = false;
  if (id) { g.target = { x: ROOMS[g.room][id].stand, spot: id }; return; }
  g.target = { x: Math.max(VIEW.walkLeft, Math.min(VIEW.walkRight, x)), spot: null };
  g.selected = null;
}

export function clickItem(g, id) {
  if (g.ending) return;
  // first press picks it up; a second press puts it back and Wick says what it is
  if (g.selected !== id) { g.selected = id; return; }
  g.selected = null;
  say(g, ITEMS[id].look);
}

function enter(g, room, text) {
  g.room = room; g.selected = null; g.talking = false;
  g.wick.x = room === 'lamp' ? 760 : 775; g.wick.face = -1;
  say(g, text);
}

export function askMarrow(g, topic) { say(g, topicAnswer(g.flags, topic), 'Marrow'); }

const ACTIONS = {
  net(g, f, item) {
    if (item) return say(g, 'The net has no use for that. It is mostly holes.');
    if (f.gotFish) return say(g, 'One was enough. The rest are her supper.');
    f.gotFish = true; give(g, 'fish');
    say(g, f.askedFirst ? 'One herring, with her blessing.' : 'A dried herring. Nobody will miss one... will they?');
  },
  crate(g, f, item) {
    if (item) return say(g, 'The crate is full of salt. It needs nothing from me.');
    if (f.gotOil) return say(g, 'Only salt now, and a faint smell of mackerel.');
    f.gotOil = true; give(g, 'oil'); say(g, 'Buried in the salt: a flask of lamp oil. Someone saved it for a bad night.');
  },
  marrow(g, f, item) {
    if (item === 'fish') return say(g, 'Not me, child. The cat.', 'Marrow');
    g.talking = true;
    say(g, marrowSays(f), 'Marrow');
    if (f.gaveMatches && !f.lit) give(g, 'matches');
  },
  cat(g, f, item) {
    if (f.catGone) { f.gotKey = true; give(g, 'key'); return say(g, 'The lighthouse key. Thank you, Captain. Marrow should hear of this.'); }
    if (item === 'fish') { f.catGone = true; spend(g, 'fish'); return say(g, 'Mrrow! (He hops off with the herring. Something brass glints where he sat.)', 'Captain Biscuit'); }
    if (item) return say(g, 'Mrrp. (Not interested.)', 'Captain Biscuit');
    say(g, 'He will not budge, and there is brass under him. Every cat has a price.');
  },
  door(g, f, item) {
    if (f.doorOpen) return enter(g, 'lamp', 'The lamp room. His log, the great lens, and three windows on three waters.');
    if (item === 'key') { f.keyTurned = true; spend(g, 'key'); }
    if (f.keyTurned) { g.lock.open = true; return say(g, 'The key turns, but three dials still hold the door. His rhyme is cut above them.'); }
    say(g, item ? 'That will not open a lock.' : 'Locked. The keyhole is shaped like a tiny lighthouse.');
  },
  lamp(g, f, item) {
    if (item === 'oil') { f.filled = true; spend(g, 'oil'); return say(g, 'The old lamp drinks it down. Now it wants a flame.'); }
    if (item === 'matches') {
      if (!f.filled) return say(g, 'The wick is bone dry. Oil first.');
      if (!aimSafe(g.aim)) return say(g, `Not yet. The lens faces ${WATERS[g.aim].name}. Which water would bring him home? His log will know.`);
      f.lit = true; spend(g, 'matches'); g.ending = 0.001; return say(g, 'One match, one wick, one very long breath.');
    }
    say(g, f.filled ? 'Filled and waiting. It needs a flame.' : 'Cold and empty. It needs oil, then fire.');
  },
  log(g, f, item) {
    if (item) return say(g, 'Best not to get anything on his pages.');
    f.readLog = true; say(g, LOG_LINE);
  },
  crank(g, f, item) {
    if (item) return say(g, 'The crank only wants a hand.');
    g.aim = turnLens(g.aim); say(g, `The lens grinds round to face ${WATERS[g.aim].name}.`);
  },
  stair(g) { enter(g, 'quay', 'Down again, into the salt air.'); },
};

/** One click on a dial: Wick names what came up, and the door gives way when all three fit. */
export function pressDial(g, i) {
  if (turnDial(g.lock, i)) { g.lock.open = false; g.flags.doorOpen = true; return say(g, 'Moon, herring, boat. The bolts slide back. The stair smells of old rain.'); }
  say(g, `${SYMBOL_NAMES[dialSymbol(g.lock, i)]}. ${dialRight(g.lock, i) ? 'Something clicks into place.' : 'The dial does not settle.'}`);
}

export function closeLock(g) { g.lock.open = false; }

export function interact(g, id) { ACTIONS[id](g, g.flags, g.selected); }

export function step(g, dt) {
  g.time += dt;
  if (g.ending) g.ending += dt;
  if (g.ending > 1.6 && g.room === 'lamp') { g.room = 'quay'; g.wick.x = 775; g.wick.face = -1; }
  const w = g.wick;
  w.walking = Boolean(g.target);
  if (!g.target) return;
  const dx = g.target.x - w.x;
  if (Math.abs(dx) < 4) {
    const { spot } = g.target; g.target = null; w.walking = false;
    if (spot) { w.face = ROOMS[g.room][spot].face >= w.x ? 1 : -1; interact(g, spot); }
    return;
  }
  w.face = Math.sign(dx);
  w.x += w.face * Math.min(Math.abs(dx), 320 * dt);
}

/** What Marrow has seen Wick do, newest last; shown beside the pockets. */
export function marrowMemory(f) {
  const seen = [];
  if (f.askedFirst) seen.push('You asked before you took.');
  else if (f.gotFish) seen.push('You took a herring unasked.');
  if (f.askedBoy) seen.push('You asked after her boy.');
  if (f.catGone) seen.push('You paid the Captain in fish.');
  if (f.gaveMatches) seen.push('You came back for the flame.');
  return seen.slice(-2);
}

export function goalText(f) {
  if (f.lit) return 'The boats are coming home.';
  if (f.doorOpen) return f.gaveMatches ? 'Fill it, aim it, light it.' : 'Marrow has the flame.';
  if (f.keyTurned) return 'Set the dials to his rhyme.';
  if (f.gotKey) return 'Open the lighthouse.';
  return f.met || f.gotFish ? 'Win the key from the cat.' : 'Ask Marrow about the lamp.';
}
