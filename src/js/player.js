import Gameboard from "./gameboard.js";
import Ship from "./ship.js";
class Player {
  constructor(type) {
    this._type = type;
    this._gameboard = new Gameboard();
  }

  tryPlaceShip(y, x, axis, length) {
    if (this._gameboard.canPlaceShip(y, x, axis, length)) {
      const newShip = new Ship(length);
      for (let i = 0; i < length; i++) {
        this._gameboard._grid[Number(y)][Number(x)]["occupant"] = newShip;
        axis === "y" ? y++ : x++;
      }
      this._gameboard._ships.push(newShip);
    } else {
      throw new Error("Cannot place ship");
    }
  }
}

export default Player;
