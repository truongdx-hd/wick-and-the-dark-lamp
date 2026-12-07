// Small painting helpers shared by every part of the harbour.
export function gradient(c, x0, y0, x1, y1, ...colours) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  colours.forEach((col, i) => g.addColorStop(i / (colours.length - 1), col));
  return g;
}
export function oval(c, x, y, rx, ry, fill, alpha = 1) {
  c.save(); c.globalAlpha = alpha; c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); c.restore();
}
export function shape(c, fill, points) {
  c.fillStyle = fill; c.beginPath(); points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill();
}
export function stroke(c, colour, width, points) {
  c.strokeStyle = colour; c.lineWidth = width; c.lineCap = 'round'; c.beginPath(); points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.lineCap = 'butt';
}
export function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
