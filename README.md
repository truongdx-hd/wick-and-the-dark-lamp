# wick-and-the-dark-lamp

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/truongdx-hd/wick-and-the-dark-lamp/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/truongdx-hd/wick-and-the-dark-lamp/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**Wick and the Dark Lamp** is a short point and click game. The harbour lamp has been dark for three nights and Marrow the net-mender's boy is still at sea. Win the lighthouse key from a greedy cat, find the oil, set the door's three dials to the rhyme of Marrow's boy and earn Marrow's matches. Then climb to the lamp room: his logbook tells which of three waters is safe, and the lamp must face it before you light it. Ask Marrow about the lamp, her boy or the cat. She remembers what you asked and whether you asked before taking her herring, and keeps count beside your pockets.

![Asking Marrow](screenshots/1-ask-marrow.jpg)

![His logbook](screenshots/3-his-logbook.jpg)

Click the quay to walk, click people and things to talk, look or use. Click a pocket item (or press 1-3) to pick it up, then click what to use it on; press it again to put it back and hear what it is. Right-click or Esc also puts it away. R starts over.

Everything is painted in code on one canvas, no assets, no network. `node tools/shoot.mjs` plays the game from start to end and takes the screenshots. The story has one ending: the lamp lit, facing the safe water.

- `game/src/story/` layout, rules, Marrow's topics and memory, the lens
- `game/src/paint/` sky, shore, lamp room, characters, pocket items, the homecoming at sea
- `game/src/ui/` dialogue and pockets panel, hotspot tags and cursor, the lock and logbook close-ups

```sh
python3 -m http.server 8080 -d game
```
