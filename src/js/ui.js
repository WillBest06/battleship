import Gameboard from "./gameboard.js";

class UI {
  static renderBoard(gameboard, container) {
    for (let i = 0; i < gameboard._grid.length; i++) {
      const currentRow = gameboard._grid[i];
      const rowElement = document.createElement("div");
      rowElement.classList.add("row");

      for (let j = 0; j < currentRow.length; j++) {
        const squareElement = this.squareStyler(currentRow[j]);
        squareElement.setAttribute("data-row", i);
        squareElement.setAttribute("data-col", j);
        rowElement.appendChild(squareElement);
      }

      container.appendChild(rowElement);
    }
  }

  static shipHover(gameboardElement, startingSquare, axis, length) {
    this.clearHoverUI(gameboardElement);

    let currentSquare = startingSquare;

    for (let i = 0; i < length; i++) {
      if (currentSquare === null) break;
      currentSquare.classList.add("ship-hover");
      currentSquare = this.getNextSquareElement(
        gameboardElement,
        currentSquare,
        axis
      );
    }
  }

  static clearHoverUI(gameboardElement) {
    // clear gameboard of any previous ship hovers
    const rowElements = gameboardElement.querySelectorAll(".row");
    rowElements.forEach((row) => {
      const squareElements = row.querySelectorAll(".square");
      squareElements.forEach((square) => square.classList.remove("ship-hover"));
    });
  }

  static placeShip(gameboardElement, startingSquare, axis, length) {
    let currentSquare = startingSquare;

    for (let i = 0; i < length; i++) {
      if (currentSquare === null) break;
      currentSquare.classList.add("has-ship");
      currentSquare = this.getNextSquareElement(
        gameboardElement,
        currentSquare,
        axis
      );
    }
  }

  static receiveAttack(targetSquare, outcome) {
    targetSquare.textContent = "⬤";
    if (outcome === "hit") {
      targetSquare.classList.add("hit");
    } else {
      targetSquare.classList.add("miss");
    }
  }

  static squareStyler(arraySquare) {
    const squareElement = document.createElement("div");
    squareElement.classList.add("square");

    if (arraySquare.occupant !== null && arraySquare.isHit) {
      squareElement.classList.add("hit");
    }

    if (arraySquare.occupant !== null) {
      squareElement.classList.add("has-ship");
    }
    return squareElement;
  }

  static updateAxis(axis) {
    const axisHeader = document.querySelector("h2");
    axisHeader.textContent = `Current axis: ${axis}`;
  }

  static getNextSquareElement(gameboardElement, currentSquare, axis) {
    let [y, x] = [
      currentSquare.getAttribute("data-row"),
      currentSquare.getAttribute("data-col"),
    ];

    if (axis === "y") {
      return gameboardElement.querySelector(
        `div[data-row="${Number(y) + 1}"][data-col= "${x}"]`
      );
    } else if (axis === "x") {
      return gameboardElement.querySelector(
        `div[data-row="${y}"][data-col= "${Number(x) + 1}"]`
      );
    }
  }

  static hideShipPlacementUI() {
    const container = document.querySelector(".ship-placement");
    container.classList.add("hidden");
  }

  static showWinnerModal(winner) {
    const modal = document.querySelector(".winner-modal");
    modal.showModal();

    const winnerText = modal.querySelector("h1");
    winnerText.textContent = `${winner} wins!`;
  }

  static hideWinnerModal() {
    const modal = document.querySelector(".winner-modal");
    modal.close();
  }
}

export default UI;
