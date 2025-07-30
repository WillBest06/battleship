class Gameboard {
  constructor() {
    this._grid = [];
    for (let y = 0; y < 10; y++) {
      const row = [];
      for (let x = 0; x < 10; x++) {
        // creates a new object for each cell so that they are not shared references
        row.push({ occupant: null, isHit: false });
      }
      this._grid.push(row);
    }
    this._ships = [];
  }

  receiveAttack(coordinate) {
    let [yIndex, xIndex] = this.getCoordinateIndeces(coordinate);

    this._grid[yIndex][xIndex]["isHit"] = true;
    if (this._grid[yIndex][xIndex]["occupant"] !== null) {
      this._grid[yIndex][xIndex]["occupant"].hit();
    }
  }

  getCoordinateIndeces(coordinate) {
    let yIndex = coordinate.substr(0, 1);
    yIndex = this.convertLetterToDigit(yIndex);
    let xIndex = coordinate.substr(1) - 1; // minus 1 for array index starting at 0

    return [yIndex, xIndex];
  }

  convertLetterToDigit(letter) {
    switch (letter) {
      case "A":
        letter = 0;
        break;
      case "B":
        letter = 1;
        break;
      case "C":
        letter = 2;
        break;
      case "D":
        letter = 3;
        break;
      case "E":
        letter = 4;
        break;
      case "F":
        letter = 5;
        break;
      case "G":
        letter = 6;
        break;
      case "H":
        letter = 7;
        break;
      case "I":
        letter = 8;
        break;
      case "J":
        letter = 9;
        break;

      default:
        break;
    }

    return letter;
  }

  allShipsSunk() {
    let shipsSunk = true;

    this._ships.forEach((ship) => {
      if (!ship.isSunk()) shipsSunk = false;
    });

    return shipsSunk;
  }

  canPlaceShip(x, y, axis, length) {
    if (!this.isInBounds(x, y, axis, length)) return false;

    for (let i = 0; i < length; i++) {
      if (this.hasNeighbours(x, y)) return false;
      axis === "y" ? y++ : x++;
    }

    return true;
  }

  hasNeighbours(xCoord, yCoord) {
    // loops start at coord - 1 to check square before in current axis

    yCoord = Number(yCoord);
    xCoord = Number(xCoord);

    for (let rowIndex = yCoord - 1; rowIndex <= yCoord + 1; rowIndex++) {
      for (let colIndex = xCoord - 1; colIndex <= xCoord + 1; colIndex++) {
        try {
          if (rowIndex === yCoord && colIndex === xCoord) continue; // square cannot be own neighbour
          if (this._grid[rowIndex][colIndex]["occupant"] !== null) return true;
        } catch {
          continue;
        }
      }
    }
  }

  isInBounds(x, y, axis, length) {
    const maxIndex = 9;

    if (axis === "x") {
      if (Number(x) + length - 1 <= maxIndex) return true; // -1 excludes the starting square
    }

    if (axis === "y") {
      if (Number(y) + length - 1 <= maxIndex) return true;
    }

    return false;
  }
}

export default Gameboard;
