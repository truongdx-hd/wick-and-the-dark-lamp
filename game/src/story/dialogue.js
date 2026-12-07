// Marrow the net-mender. She remembers what Wick did and in which order, and her words follow from it.
export const ITEMS = {
  fish: { name: 'Dried herring', look: 'Stiff as a boot and twice as salty. A cat would call it a feast.' },
  oil: { name: 'Lamp oil', look: 'A stoppered flask of good clear oil. Somebody hid it in the salt.' },
  key: { name: 'Brass key', look: 'Warm from a cat, and stamped with a tiny lighthouse.' },
  matches: { name: 'Matchbox', look: "Marrow's matches. The box says: for the night he is late." },
};

export function marrowSays(f) {
  if (f.gaveMatches) return f.filled ? 'The oil is in? Then strike one. He is still out there.' : 'Oil first, then flame. A dry wick only smokes.';
  if (f.gotKey) {
    f.gaveMatches = true;
    return f.askedFirst
      ? 'You asked before you took, and the Captain gave you his key. Here are my matches. The door has his rhyme.'
      : 'You pinched my herring, but you got the key with it. Take my matches. The door has his rhyme.';
  }
  if (f.gotFish && !f.askedFirst && !f.scolded) { f.scolded = true; return 'That is my herring in your pocket. I saw. If it is for the cat, I will let it pass.'; }
  if (f.gotFish) return 'That cat sits on the lighthouse key. He will trade it for one thing only, and you have it.';
  if (!f.met) { f.met = true; f.askedFirst = true; return 'The lamp is dark and my boy is still at sea. Take a herring from my net. You will need it.'; }
  return 'The net, child. Take one herring. The Captain is greedy.';
}

export function endingLines(f) {
  return [
    'Three nights dark, and now a boat turns for home.',
    f.askedFirst ? 'Marrow saves Wick the warmest seat: "You ask before you take."' : 'Marrow forgives one stolen herring. Just the one.',
  ];
}
