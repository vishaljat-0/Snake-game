let eatSound = new Audio("./sounds/eat.mp3");
let gameOverSound = new Audio("./sounds/gameover.mp3");
let bgMusic = new Audio("./sounds/bg.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.4;
// DOM ELEMENTS + CONSTANT VALUES

let board = document.querySelector(".board");
let starting = document.querySelector(".starting");
let start = document.querySelector("#start");
let restart = document.querySelector("#restart");
let scoretag = document.querySelector("#score span");
let timetag = document.querySelector("#time span");
let highscoretag = document.querySelector("#highscore span");

// State varibles
let direction = "right";

const blockheight = 50;
const blockwidth = 50;
let intervelid = null;
let timerid = null;

let cols = Math.floor(board.clientWidth / blockwidth);
let rows = Math.floor(board.clientHeight / blockheight);
let score = 0;

let highscore = localStorage.getItem("highscore") || 0;
highscoretag.innerText = highscore;
let time = `00:00`;
timetag.innerText = time;
let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};

// Helper functions for ui change
function showrestart() {
  starting.style.display = "flex";
  start.style.display = "none";
  restart.style.display = "flex";
}
function showstart() {
  starting.style.display = "flex";
  start.style.display = "flex";
  restart.style.display = "none";
}

// Game internal function( reset, timer, grid creation)
function resetGame() {
  snake.length = 1;
  snake[0] = { x: 1, y: 3 };
  time = `00:00`;
  clearInterval(timerid);

  score = 0;
  scoretag.innerText = score;
  timetag.innerText = time;

  direction = "right";

  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };

  document.querySelectorAll(".fill").forEach((b) => b.classList.remove("fill"));
  document.querySelectorAll(".food").forEach((b) => b.classList.remove("food"));
}

function timer() {
  let [min, sec] = time.split(":").map(Number);
  if (sec == 59) {
    min++;
    sec = 0;
  } else {
    sec++;
  }
  time = `${min.toString().padStart(2, "0")}:${sec
    .toString()
    .padStart(2, "0")}`;
  timetag.innerText = time;
}
// grid + snake setup

const blocks = [];
const snake = [
  {
    x: 1,
    y: 3,
  },
];

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${row}-${col}`] = block;
  }
}

// MAIN GAME FUNCTION  render()
function render() {
  let head = null;
  blocks[`${food.x}-${food.y}`].classList.add("food");
  if (direction == "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction == "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction == "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  } else if (direction == "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  }

  //  game over wall collision
  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    gameOverSound.currentTime = 0;
    gameOverSound.play();
    bgMusic.pause();
    clearInterval(intervelid);
    showrestart();

    return;
  }
  //  food consume
  if (head.x == food.x && head.y == food.y) {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    snake.push({
      x: food.x,
      y: food.y,
    });
    eatSound.currentTime = 0;
    eatSound.play();
    score += 10;
    scoretag.innerText = score;
    if (score > highscore) {
      highscore = score;
      localStorage.setItem("highscore", highscore.toString());
      highscoretag.innerText = highscore;
    }

    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
  }

  snake.forEach((presentblock) => {
    blocks[`${presentblock.x}-${presentblock.y}`].classList.remove("fill");
  });

  snake.unshift(head);
  snake.pop();

  //  SELF COLLISION CHECK

  for (let i = 1; i < snake.length; i++) {
    if (snake[0].x == snake[i].x && snake[0].y == snake[i].y) {
      clearInterval(intervelid);
      showrestart();
      return;
    }
  }

  snake.forEach((presentblock) => {
    blocks[`${presentblock.x}-${presentblock.y}`].classList.add("fill");
  });
}
addEventListener("keydown", (e) => {
  if (e.key == "ArrowLeft") {
    direction = "left";
  } else if (e.key == "ArrowRight") {
    direction = "right";
  } else if (e.key == "ArrowUp") {
    direction = "up";
  } else if (e.key == "ArrowDown") {
    direction = "down";
  }
});

restart.addEventListener("click", () => {
  resetGame();
  starting.style.display = "none";

  intervelid = setInterval(render, 400);
  timerid = setInterval(timer, 1000);
  bgMusic.currentTime = 0;
  bgMusic.play();
});

start.addEventListener("click", () => {
  starting.style.display = "none";
  bgMusic.currentTime = 0;
  bgMusic.play();
  intervelid = setInterval(render, 400);
  timerid = setInterval(timer, 1000);
});
