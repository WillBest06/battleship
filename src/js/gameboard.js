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

  receiveAttack(y, x) {
    this._grid[y][x]["isHit"] = true;
    if (this._grid[y][x]["occupant"] !== null) {
      this._grid[y][x]["occupant"].hit();
      return "hit";
    }

    return "miss";
  }

  allShipsSunk() {
    let shipsSunk = true;

    this._ships.forEach((ship) => {
      if (!ship.isSunk()) shipsSunk = false;
    });

    return shipsSunk;
  }

  canPlaceShip(y, x, axis, length) {
    const shipIsInBounds = this.shipIsInBounds(y, x, axis, length);
    let draftLocationHasNoNeighbours = true;

    for (let i = 0; i < length; i++) {
      if (this.squareHasNeighbours(y, x)) {
        draftLocationHasNoNeighbours = false;
        break;
      }
      axis === "y" ? y++ : x++;
    }

    return shipIsInBounds && draftLocationHasNoNeighbours;
  }

  squareHasNeighbours(yCoord, xCoord) {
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

  shipIsInBounds(y, x, axis, length) {
    const maxIndex = 9;

    if (axis === "y") {
      if (Number(y) + length - 1 <= maxIndex) return true;
    }

    if (axis === "x") {
      if (Number(x) + length - 1 <= maxIndex) return true; // -1 excludes the starting square
    }

    return false;
  }
}

export default Gameboard;
