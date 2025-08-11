import UI from "./ui.js";
import Player from "./player.js";
import Ship from "./ship.js";
import ComputerPlayer from "./computerPlayer.js";
import Gameboard from "./gameboard.js";

const human = new Player("human");
const computer = new ComputerPlayer("computer");

const humanGameboardElement = document.querySelector(".gameboard#human");
const computerGameboardElement = document.querySelector(".gameboard#computer");
const toggleAxis = document.querySelector(".toggle");
const winnerModal = document.querySelector("dialog.winner-modal");
const closeModal = winnerModal.querySelector("button");
closeModal.addEventListener("click", () => UI.hideWinnerModal());

function controlBoardSetup() {
  const shipsToPlace = [
    {
      name: "Carrier",
      length: 5,
    },
    {
      name: "Battleship",
      length: 4,
    },
    {
      name: "Cruiser",
      length: 3,
    },
    {
      name: "Submarine",
      length: 3,
    },
    {
      name: "Destroyer",
      length: 2,
    },
  ];

  let numOfShipsPlaced = 0;

  humanGameboardElement.addEventListener("mouseleave", () => {
    UI.clearHoverUI(humanGameboardElement);
  });

  toggleAxis.addEventListener("click", () => {
    handleAxisChange();
  });

  humanGameboardElement.addEventListener("mouseover", (e) => {
    if (numOfShipsPlaced >= shipsToPlace.length)
      return UI.clearHoverUI(humanGameboardElement);
    handleShipHover(e, shipsToPlace[numOfShipsPlaced]);
  });

  humanGameboardElement.addEventListener("click", (e) => {
    try {
      handleShipPlacement(e, shipsToPlace[numOfShipsPlaced]);
      numOfShipsPlaced++;
    } catch (error) {}

    if (numOfShipsPlaced === shipsToPlace.length) {
      controlGame();
      return UI.hideShipPlacementUI();
    }
  });

  computer.placeAllShips(shipsToPlace);
}

function handleGameLoad() {
  localStorage.setItem("ship-axis", "y");
  UI.renderBoard(human._gameboard, humanGameboardElement);
  UI.renderBoard(computer._gameboard, computerGameboardElement);
  controlBoardSetup();
}

function handleHumanAttack(e) {
  const squareAttacked = e.target;

  const [y, x] = [
    squareAttacked.getAttribute("data-row"),
    squareAttacked.getAttribute("data-col"),
  ];

  if (computer._gameboard._grid[y][x]["isHit"] === true) return; // cannot attack same square twice

  const attackResult = computer._gameboard.receiveAttack(y, x);
  UI.receiveAttack(squareAttacked, attackResult);
  if (computer._gameboard.allShipsSunk()) {
    computerGameboardElement.removeEventListener("click", handleHumanAttack);
    return UI.showWinnerModal("Human");
  }

  computer.autoAttack(human._gameboard);
  if (human._gameboard.allShipsSunk()) {
    computerGameboardElement.removeEventListener("click", handleHumanAttack);
    return UI.showWinnerModal("Computer");
  }
}

function controlGame() {
  computerGameboardElement.addEventListener("click", handleHumanAttack);
}

handleGameLoad();

function handleAxisChange() {
  if (localStorage.getItem("ship-axis") === "y") {
    localStorage.setItem("ship-axis", "x");
  } else {
    localStorage.setItem("ship-axis", "y");
  }
  UI.updateAxis(localStorage.getItem("ship-axis"));
}

function handleShipPlacement(e, ship) {
  const squareClicked = e.target;
  const axis = localStorage.getItem("ship-axis");
  const [x, y] = [
    squareClicked.getAttribute("data-col"),
    squareClicked.getAttribute("data-row"),
  ];
  try {
    human.tryPlaceShip(y, x, axis, ship["length"]);
    UI.placeShip(humanGameboardElement, squareClicked, axis, ship["length"]);
  } catch (error) {
    throw new Error(error);
  }
}

function handleShipHover(e, ship) {
  const shipNameElement = document.querySelector(".ship-name");
  shipNameElement.textContent = `Place your ${ship["name"]}`;

  UI.shipHover(
    humanGameboardElement,
    e.target,
    localStorage.getItem("ship-axis"),
    ship["length"]
  );
}
