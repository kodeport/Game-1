const board = document.getElementById("game-board");
const scoreDisplay = document.getElementById("score");
const levelDisplay = document.getElementById("level");
const restartBtn = document.getElementById("restart");

const boardSize = 20;
let snake = [{ x: 10, y: 10 }];
let direction = { x: 0, y: 0 };
let lastRenderTime = 0;
let speed = 5;
let score = 0;
let level = 1;
let food = getRandomFood();

function drawGame() {
  board.innerHTML = "";
  drawSnake();
  drawFood();
}

function drawSnake() {
  snake.forEach((segment, index) => {
    const el = document.createElement("div");
    el.style.gridRowStart = segment.y;
    el.style.gridColumnStart = segment.x;
    el.classList.add(index === 0 ? "snake-head" : "snake");
    board.appendChild(el);
  });
}

function drawFood() {
  const el = document.createElement("div");
  el.style.gridRowStart = food.y;
  el.style.gridColumnStart = food.x;
  el.classList.add("food", `food-${food.type}`);
  board.appendChild(el);
}

function moveSnake() {
  const head = {
    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y,
  };

  // Wrap-around
  if (head.x < 1) head.x = boardSize;
  if (head.x > boardSize) head.x = 1;
  if (head.y < 1) head.y = boardSize;
  if (head.y > boardSize) head.y = 1;

  snake.unshift(head);

  // Has the food been eaten?
  if (head.x === food.x && head.y === food.y) {
    score++;
    updateUI();
    food = getRandomFood();

    // Level Up
    if (score % 5 === 0) {
      level++;
      speed += 1;
    }
  } else {
    snake.pop();
  }
}

function updateUI() {
  scoreDisplay.textContent = score;
  levelDisplay.textContent = level;
}

function getRandomFood() {
  const types = ["apple", "grape", "carrot"];
  const type = types[Math.floor(Math.random() * types.length)];
  let position;
  while (true) {
    position = {
      x: Math.floor(Math.random() * boardSize) + 1,
      y: Math.floor(Math.random() * boardSize) + 1,
      type: type,
    };
    if (!snake.some((seg) => seg.x === position.x && seg.y === position.y))
      break;
  }
  return position;
}

function checkSelfCollision() {
  const head = snake[0];
  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      alert("💀 Game Over!");
      resetGame();
    }
  }
}

function resetGame() {
  snake = [{ x: 10, y: 10 }];
  direction = { x: 0, y: 0 };
  score = 0;
  level = 1;
  speed = 5;
  food = getRandomFood();
  updateUI();
}

window.addEventListener("keydown", (e) => {
  switch (e.key) {
    case "ArrowUp":
      if (direction.y === 0) direction = { x: 0, y: -1 };
      break;
    case "ArrowDown":
      if (direction.y === 0) direction = { x: 0, y: 1 };
      break;
    case "ArrowLeft":
      if (direction.x === 0) direction = { x: -1, y: 0 };
      break;
    case "ArrowRight":
      if (direction.x === 0) direction = { x: 1, y: 0 };
      break;
  }
});

restartBtn.addEventListener("click", resetGame);

function gameLoop(currentTime) {
  window.requestAnimationFrame(gameLoop);
  const secondsSinceLast = (currentTime - lastRenderTime) / 650;
  if (secondsSinceLast < 1 / speed) return;

  lastRenderTime = currentTime;
  moveSnake();
  checkSelfCollision();
  drawGame();
}

window.requestAnimationFrame(gameLoop);
