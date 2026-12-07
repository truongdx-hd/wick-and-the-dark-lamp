// The three dials on the lighthouse door. They open to Marrow's boy's rhyme, read from the story, not guessed.
export const SYMBOLS = ['anchor', 'moon', 'star', 'fish', 'boat'];
export const SYMBOL_NAMES = { anchor: 'Anchor', moon: 'Moon', star: 'Star', fish: 'Herring', boat: 'Boat' };
export const RHYME = ['What lights my way,', 'what fills our net,', 'what you wait for yet.'];
const ANSWER = ['moon', 'fish', 'boat'];

export const newLock = () => ({ open: false, solved: false, dials: [0, 2, 0] });
export const dialSymbol = (lock, i) => SYMBOLS[lock.dials[i]];
export const dialRight = (lock, i) => dialSymbol(lock, i) === ANSWER[i];

/** Turns one dial a notch; true once all three agree with the rhyme. */
export function turnDial(lock, i) {
  lock.dials[i] = (lock.dials[i] + 1) % SYMBOLS.length;
  lock.solved = ANSWER.every((_, k) => dialRight(lock, k));
  return lock.solved;
}
