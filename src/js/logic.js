import UI from "./ui.js";
import Player from "./player.js";
import Ship from "./ship.js";

const human = new Player("human");
const computer = new Player("computer");

const humanGameboardElement = document.querySelector(".gameboard#human");
const computerGameboardElement = document.querySelector(".gameboard#computer");
const toggleAxis = document.querySelector(".toggle");

function onGameLoad() {
  localStorage.setItem("ship-axis", "y");
  UI.renderBoard(human._gameboard, humanGameboardElement);
  UI.renderBoard(computer._gameboard, computerGameboardElement);
}

onGameLoad();

humanGameboardElement.addEventListener("mouseover", (e) => {
  handleShipHover(e);
});

humanGameboardElement.addEventListener("mousedown", (e) => {
  handleShipPlacement(e);
});

toggleAxis.addEventListener("click", () => {
  handleAxisChange();
});

function handleAxisChange() {
  if (localStorage.getItem("ship-axis") === "y") {
    localStorage.setItem("ship-axis", "x");
  } else {
    localStorage.setItem("ship-axis", "y");
  }
  UI.updateAxis(localStorage.getItem("ship-axis"));
}

function handleShipPlacement(e) {
  const squareClicked = e.target;
  const axis = localStorage.getItem("ship-axis");
  const [x, y] = [
    squareClicked.getAttribute("data-col"),
    squareClicked.getAttribute("data-row"),
  ];
  try {
    human.tryPlaceShip(x, y, axis, 3);
    UI.placeShip(humanGameboardElement, squareClicked, axis, 3);
  } catch (error) {}
}

function handleShipHover(e) {
  UI.shipHover(
    humanGameboardElement,
    e.target,
    localStorage.getItem("ship-axis"),
    3
  );
}
