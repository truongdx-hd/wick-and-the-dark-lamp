# wick-and-the-dark-lamp

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/truongdx-hd/wick-and-the-dark-lamp/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/truongdx-hd/wick-and-the-dark-lamp/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**Wick and the Dark Lamp** is a short point and click game. The harbour lamp has been dark for three nights and a lamplighter's apprentice has one dusk to relight it: find a dry match in the salt crate, bribe a cat off the lighthouse key with a dried herring, unlock the door and climb to the lamp.

![Wick at the salt crate](screenshots/1-crate-and-fish.jpg)

Click the harbour to walk, click things to look at or use them. Click a pocket item (or press 1-9) to pick it up, then click what to use it on. Right-click or Esc puts it away. R replays after the ending.

Everything is painted in code on one canvas, no assets, no network. `node tools/shoot.mjs` plays the game with real mouse events and takes the screenshots.

```sh
python3 -m http.server 8080 -d game
```
