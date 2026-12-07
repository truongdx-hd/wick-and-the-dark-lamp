// The close-up of his logbook: the last page in big handwriting, and the chart he drew beside it.
import { gradient, oval, shape, stroke } from '../paint/brush.js';

function paintBook(c) {
  c.fillStyle = '#6a2c28'; c.fillRect(0, 0, 960, 600);
  c.fillStyle = gradient(c, 18, 0, 942, 0, '#e8d4a4', '#fbeecb', '#b89c70', '#fbeecb', '#e8d4a4'); c.fillRect(18, 18, 924, 564);
}

function paintWords(c) {
  c.textAlign = 'center'; c.fillStyle = '#8a3028'; c.font = 'bold 28px Georgia, serif'; c.fillText('THE LAST PAGE OF HIS LOG', 480, 58);
  c.fillStyle = '#2a1830'; c.font = 'italic bold 78px Georgia, serif';
  ['Coming home, steer', 'where the gulls sleep.'].forEach((l, i) => c.fillText(l, 480, 136 + i * 82, 890));
  c.fillStyle = '#8a3028'; c.font = 'italic bold 54px Georgia, serif';
  ['The Teeth', 'bite in', 'the dark.'].forEach((l, i) => c.fillText(l, 236, 348 + i * 66));
  c.font = 'italic 17px Georgia, serif'; c.fillText('Click to close the book.', 236, 556);
}

function paintGull(c, x, y, s) {
  stroke(c, '#2a1830', 4, [[x - 22 * s, y], [x - 11 * s, y - 10 * s], [x, y], [x + 11 * s, y - 10 * s], [x + 22 * s, y]]);
}

function paintChart(c) {
  c.fillStyle = '#7fb0b8'; c.fillRect(498, 52, 386, 348);
  // the Teeth: black fangs, crossed out in red
  [[520, 0], [556, 26], [598, 6], [632, 30]].forEach(([x, d]) => shape(c, '#2a1830', [[x, 190 + d], [x + 18, 112 + d], [x + 38, 190 + d]]));
  stroke(c, '#c0283c', 12, [[532, 110], [662, 220]]); stroke(c, '#c0283c', 12, [[662, 110], [532, 220]]);
  // Gull Rock, ringed in gold, with its sleepers
  oval(c, 800, 168, 70, 70, '#ffd34a', 0.7); shape(c, '#6a4a58', [[748, 200], [774, 142], [806, 128], [852, 200]]);
  paintGull(c, 780, 122, 1); paintGull(c, 826, 142, 0.8);
  // the safe way in: a dotted course past the rock to the lamp
  c.setLineDash([14, 12]); stroke(c, '#8a3028', 6, [[872, 214], [858, 244], [790, 262], [700, 292], [640, 338]]); c.setLineDash([]);
  shape(c, '#fff6e4', [[594, 392], [606, 300], [630, 300], [642, 392]]); shape(c, '#c0364e', [[601, 340], [635, 340], [637, 362], [599, 362]]); oval(c, 618, 290, 16, 16, '#ffd34a');
  c.textAlign = 'center'; c.fillStyle = '#2a1830'; c.font = 'bold 30px Georgia, serif';
  c.fillText('THE TEETH', 592, 260); c.fillText('GULL ROCK', 790, 94); c.fillText('home', 698, 386);
}

export function paintLogbook(c, g) {
  if (!g.reading) return;
  paintBook(c); paintWords(c);
  c.save(); c.translate(472 - 498 * 0.92, 248 - 52 * 0.92); c.scale(0.92, 0.92); paintChart(c); c.restore();
  c.textAlign = 'left';
}
