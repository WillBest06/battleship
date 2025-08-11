import Player from "./player.js";
import UI from "./ui.js";

class ComputerPlayer extends Player {
  placeAllShips(shipsList) {
    for (let ship of shipsList) {
      let placed = false;

      while (!placed) {
        let x = this.getRandomCoordinate();
        let y = this.getRandomCoordinate();
        let axis = this.getRandomAxis();

        try {
          this.tryPlaceShip(x, y, axis, ship["length"]);
          placed = true;
        } catch (error) {}
      }
    }
  }

  getRandomCoordinate() {
    return Math.floor(10 * Math.random());
  }

  getRandomAxis() {
    return Math.random() > 0.5 ? "y" : "x";
  }

  autoAttack(enemyGameboard) {
    let attackReceived = false;

    while (!attackReceived) {
      const [y, x] = [this.getRandomCoordinate(), this.getRandomCoordinate()];

      if (enemyGameboard._grid[y][x]["isHit"] === true) continue;

      const enemyGameboardElement = document.querySelector(".gameboard#human");
      const targetSquareElement = enemyGameboardElement.querySelector(
        `div[data-row="${y}"][data-col="${x}"]`
      );

      const attackResult = enemyGameboard.receiveAttack(y, x);
      attackReceived = true;
      UI.receiveAttack(targetSquareElement, attackResult);
    }
  }
}

export default ComputerPlayer;
