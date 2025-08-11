import Player from "../src/js/player.js";
import Gameboard from "../src/js/gameboard.js";
import Ship from "../src/js/ship.js";

const myPlayer = new Player("human");

test("place ship vertically", () => {
  myPlayer.tryPlaceShip(0, 0, "y", 2);

  expect(myPlayer._gameboard._grid[0][0]).toEqual({
    occupant: { _size: 2, _hits: 0 },
    isHit: false,
  });
  expect(myPlayer._gameboard._grid[0][0]["occupant"]).toBeInstanceOf(Ship);

  expect(myPlayer._gameboard._grid[1][0]).toEqual({
    occupant: { _size: 2, _hits: 0 },
    isHit: false,
  });
  expect(myPlayer._gameboard._grid[1][0]["occupant"]).toBeInstanceOf(Ship);
});

test("place ship horizontally", () => {
  myPlayer.tryPlaceShip(5, 5, "x", 2);

  expect(myPlayer._gameboard._grid[5][5]).toEqual({
    occupant: { _size: 2, _hits: 0 },
    isHit: false,
  });
  expect(myPlayer._gameboard._grid[5][5]["occupant"]).toBeInstanceOf(Ship);

  expect(myPlayer._gameboard._grid[5][6]).toEqual({
    occupant: { _size: 2, _hits: 0 },
    isHit: false,
  });
  expect(myPlayer._gameboard._grid[5][6]["occupant"]).toBeInstanceOf(Ship);
});

test("place ship at invalid coordinate", () => {
  expect(() => myPlayer.tryPlaceShip(11, 11, "y", 2)).toThrow(
    "Cannot place ship"
  );
});

test("create human player", () => {
  expect(myPlayer._type).toBe("human");
  expect(myPlayer._gameboard).toBeInstanceOf(Gameboard);
});
