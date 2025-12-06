let board = document.querySelector(".board");
const blockheight = 50;
const blockwidth = 50;
let intervelid = null;
let starting = document.querySelector(".starting");

let cols = Math.floor(board.clientWidth / blockwidth);
let rows = Math.floor(board.clientHeight / blockheight);
let start = document.querySelector("#start");
let restart = document.querySelector("#restart");
let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};
console.log(start);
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
function resetGame() {
  snake.length = 1;
  snake[0] = { x: 1, y: 3 };

  direction = "right";

  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };

  document.querySelectorAll(".fill").forEach((b) => b.classList.remove("fill"));
  document.querySelectorAll(".food").forEach((b) => b.classList.remove("food"));
}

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
    block.innerText = `${row}-${col}`;
    board.appendChild(block);
    blocks[`${row}-${col}`] = block;
  }
}
// console.log(blocks);
function render() {
  let head = null;
  blocks[`${food.x}-${food.y}`].classList.add("food");
  start.addEventListener("click", () => {});
  if (direction == "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction == "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction == "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  } else if (direction == "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  }

  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    clearInterval(intervelid);
    showrestart();

    return;
  }

  if (head.x == food.x && head.y == food.y) {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    snake.push({
      x: food.x,
      y: food.y,
    });

    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
  }

  snake.forEach((presentblock) => {
    console.log(
      blocks[`${presentblock.x}-${presentblock.y}`].classList.remove("fill")
    );
    console.log("hello");
  });

  console.log(head);
  snake.unshift(head);
  snake.pop();

  snake.forEach((presentblock) => {
    console.log(
      blocks[`${presentblock.x}-${presentblock.y}`].classList.add("fill")
    );
    console.log("hello");
  });
}
let direction = "right";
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

  intervelid = setInterval(render, 200);
});

start.addEventListener("click", () => {
  starting.style.display = "none";

  intervelid = setInterval(render, 200);
});
