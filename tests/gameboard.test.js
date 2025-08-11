import Gameboard from "../src/js/gameboard.js";
import Ship from "../src/js/ship.js";

const myGameboard = new Gameboard();
myGameboard._grid[0][0] = { occupant: new Ship(2), isHit: false };
myGameboard._ships = [new Ship(1), new Ship(2)];

test("receive attack on empty square", () => {
  let [y, x] = [9, 9];
  myGameboard.receiveAttack(x, y);
  expect(myGameboard._grid[y][x]).toEqual({
    occupant: null,
    isHit: true,
  });
});

test("receive attack on ship square", () => {
  let [y, x] = [0, 0];
  myGameboard.receiveAttack(y, x);
  expect(myGameboard._grid[y][x]).toEqual({
    occupant: { _hits: 1, _size: 2 },
    isHit: true,
  });

  expect(myGameboard._grid[y][x]["occupant"].isSunk()).toBeFalsy();
});

test("keep track of ships on board", () => {
  expect(myGameboard._ships.length).toBe(2);
  expect(myGameboard._ships[0]).toBeInstanceOf(Ship);
  expect(myGameboard._ships[0].isSunk()).toBeFalsy();
});

test("all ships not sunk", () => {
  expect(myGameboard.allShipsSunk()).toBeFalsy();
});

test("all ships sunk", () => {
  myGameboard._ships.forEach((ship) => (ship._hits = ship._size));

  expect(myGameboard.allShipsSunk()).toBeTruthy();
});

test("square has neighbours", () => {
  expect(myGameboard.squareHasNeighbours(0, 1)).toBeTruthy();
});

test("square has no neighbours", () => {
  expect(myGameboard.squareHasNeighbours(7, 7)).toBeFalsy();
});

test("ship is in bounds", () => {
  expect(myGameboard.shipIsInBounds(7, 7, "y", 3)).toBeTruthy();
});

test("ship is out of bounds", () => {
  expect(myGameboard.shipIsInBounds(7, 7, "x", 4)).toBeFalsy();
});
