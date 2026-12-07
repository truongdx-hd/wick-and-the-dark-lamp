// Where everything stands. Logical size is 960x600: the scene on top, the dialogue and pockets below.
export const VIEW = { width: 960, height: 600, sceneHeight: 450, scale: 4 / 3, floor: 428, walkLeft: 30, walkRight: 880 };

// box = clickable area, stand = where Wick walks to, face = the point Wick looks at, tag = label position.
export const HOTSPOTS = {
  net: { label: 'Herring net', box: [40, 240, 180, 392], stand: 190, face: 110, tag: [111, 260] },
  crate: { label: 'Salt crate', box: [255, 354, 345, 430], stand: 365, face: 300, tag: [300, 338] },
  marrow: { label: 'Marrow', box: [425, 300, 500, 430], stand: 548, face: 462, tag: [462, 282] },
  cat: { label: 'Captain Biscuit', box: [600, 330, 690, 430], stand: 570, face: 645, tag: [645, 314] },
  door: { label: 'Lighthouse door', box: [815, 345, 877, 430], stand: 775, face: 846, tag: [846, 326] },
  lamp: { label: 'The great lamp', box: [805, 100, 885, 175], stand: 775, face: 845, tag: [845, 84] },
};
