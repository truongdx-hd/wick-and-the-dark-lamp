// The lens in the lamp room: it can face three waters, and only one of them brings a boat home safe.
export const WATERS = [
  { id: 'town', name: 'the town roofs', x: 480 },
  { id: 'teeth', name: 'the Teeth', x: 235 },
  { id: 'gulls', name: 'Gull Rock', x: 725 },
];
export const newLens = () => 0;
export const turnLens = (aim) => (aim + 1) % WATERS.length;
export const aimSafe = (aim) => WATERS[aim].id === 'gulls';
export const LOG_LINE = 'Last page: "Coming home, steer where the gulls sleep. The Teeth bite in the dark."';
