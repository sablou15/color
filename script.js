
"use strict";

// 使用する色
const colors = [
  "#FF5252",
  "#FFB300",
  "#FFFF00",
  "#66BB6A",
  "#29B6F6",
  "#3F51B5",
  "#AB47BC",
  "#EC407A"
];

// ゲームの状態
let flipped = [];
let moves = 0;
let score = 0;
let lock = false;

// HTMLの要素を取得
const game = document.getElementById("game");
const movesDisplay = document.getElementById("moves");
const scoreDisplay = document.getElementById("score");
const message = document.getElementById("message");
const resetButton = document.getElementById("reset");

// ゲーム開始
function startGame() {
  flipped = [];
  moves = 0;
  score = 0;
  lock = false;

  movesDisplay.textContent = "0";
  scoreDisplay.textContent = "0";
  message.textContent = "同じ色を2枚見つけよう！";

  game.innerHTML = "";

  // 色を2枚ずつ用意してシャッフル
  const cards = [...colors, ...colors];

  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [cards[i], cards[j]] = [cards[j], cards[i]];
  }

  // カードを作成
  cards.forEach((color, index) => {
    const card = document.createElement("button");

    card.type = "button";
    card.className = "card";
    card.dataset.color = color;
    card.dataset.index = index;
    card.setAttribute("aria-label", "裏向きのカード");

    card.addEventListener("click", () => {
      flipCard(card);
    });

    game.appendChild(card);
  });
}

// カードをめくる
function flipCard(card) {
  if (
    lock ||
    card.classList.contains("flipped") ||
    card.classList.contains("matched")
  ) {
    return;
  }

  card.style.backgroundColor = card.dataset.color;
  card.classList.add("flipped");
  card.setAttribute("aria-label", "色のカード");

  flipped.push(card);

  if (flipped.length === 2) {
    moves++;

    movesDisplay.textContent = moves;

    checkMatch();
  }
}

// 正解かどうか判定
function checkMatch() {
  const [first, second] = flipped;

  if (first.dataset.color === second.dataset.color) {
    first.classList.add("matched");
    second.classList.add("matched");

    first.disabled = true;
    second.disabled = true;

    score++;

    scoreDisplay.textContent = score;

    flipped = [];

    // 全部揃った場合
    if (score === colors.length) {
      message.textContent =
        `🎉 ゲームクリア！ ${moves}手で完成！`;
    }

  } else {
    lock = true;

    setTimeout(() => {
      flipped.forEach(card => {
        card.style.backgroundColor = "#8874b9";
        card.classList.remove("flipped");
        card.setAttribute("aria-label", "裏向きのカード");
      });

      flipped = [];
      lock = false;

    }, 900);
  }
}

// リセットボタン
resetButton.addEventListener("click", startGame);

// 初期化
startGame();
