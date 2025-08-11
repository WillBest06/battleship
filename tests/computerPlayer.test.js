import Gameboard from "../src/js/gameboard.js";
import ComputerPlayer from "../src/js/computerPlayer.js";

let myComputer = new ComputerPlayer("computer");

test("create human player", () => {
  expect(myComputer._type).toBe("computer");
  expect(myComputer._gameboard).toBeInstanceOf(Gameboard);
});

test("random coordinate in range 0-9", () => {
  const randomCoordinate = myComputer.getRandomCoordinate();

  expect(randomCoordinate).toBeGreaterThanOrEqual(0);
  expect(randomCoordinate).toBeLessThan(10);
});

test("random axis either x or y", () => {
  const possibleValues = ["x", "y"];

  expect(possibleValues).toContain(myComputer.getRandomAxis());
});
