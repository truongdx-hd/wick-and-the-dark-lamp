// What Wick can ask Marrow. Her answers follow from what he has done, and she remembers what he asked.
export const TOPICS = [
  { id: 'lamp', ask: 'The dark lamp' },
  { id: 'boy', ask: 'Your boy' },
  { id: 'cat', ask: 'That cat' },
];

export function topicAnswer(f, id) {
  if (id === 'boy') {
    f.askedBoy = true;
    return 'He fishes past the Teeth. Read his log upstairs before you aim that lamp.';
  }
  if (id === 'cat') {
    f.askedCat = true;
    if (f.catGone) return 'Fed and smug. You pay your debts in herring, and he does not forget it.';
    return 'The Captain sits on whatever matters. Tonight it is brass. Fish moves him, nothing else.';
  }
  if (f.doorOpen) return 'Oil, a true aim, then flame. In that order, or he steers wrong.';
  return f.askedBoy ? 'You asked after my boy first. So I will say it plain: the key is under the cat.' : 'Three nights dark. The door wants its key and his rhyme.';
}
