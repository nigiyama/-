const questions = [
  {
    q: "分数 3/4 と 1/8 を足すと？",
    choices: ["7/8", "1", "5/6"],
    answer: "7/8",
    hint: "分母を8にそろえて考えよう。3/4は6/8になるよ。",
  },
  {
    q: "日本の国会は主に何を決める場所？",
    choices: ["法律", "天気", "植物の名前"],
    answer: "法律",
    hint: "くらしのルールを作るところだよ。",
  },
  {
    q: "英語で 'library' は何？",
    choices: ["図書館", "病院", "公園"],
    answer: "図書館",
    hint: "本を借りる場所を思い出してみよう。",
  },
  {
    q: "台形の面積の公式として正しいのは？",
    choices: ["(上底+下底)×高さ÷2", "たて×よこ", "半径×半径×3.14"],
    answer: "(上底+下底)×高さ÷2",
    hint: "平行な2つの辺を先に足してから考えるよ。",
  },
  {
    q: "地球が1日に1回転する運動は？",
    choices: ["自転", "公転", "停止"],
    answer: "自転",
    hint: "昼と夜ができる理由だよ。",
  },
];

const totalCells = 10;
let currentCell = 1;
let currentQuestion = 0;

const board = document.getElementById("board");
const positionText = document.getElementById("positionText");
const message = document.getElementById("message");
const questionText = document.getElementById("questionText");
const choicesBox = document.getElementById("choices");
const hintText = document.getElementById("hintText");
const quizForm = document.getElementById("quizForm");

function buildBoard() {
  board.innerHTML = "";
  for (let i = 1; i <= totalCells; i += 1) {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.dataset.cell = String(i);
    cell.textContent = `${i}`;
    board.appendChild(cell);
  }
  placeCharacter("jump");
}

function placeCharacter(animation = "") {
  document.querySelectorAll(".character").forEach((el) => el.remove());
  const current = board.querySelector(`[data-cell='${currentCell}']`);
  const actor = document.createElement("div");
  actor.className = `character ${animation}`.trim();
  actor.setAttribute("aria-label", "キャラクター");
  current.appendChild(actor);
  positionText.textContent = `${currentCell} / ${totalCells}`;
}

function showQuestion() {
  const question = questions[currentQuestion % questions.length];
  questionText.textContent = question.q;
  choicesBox.innerHTML = "";

  question.choices.forEach((choice, idx) => {
    const id = `choice-${idx}`;
    const label = document.createElement("label");
    label.className = "choice";
    label.htmlFor = id;

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = choice;
    input.id = id;
    input.required = true;

    const span = document.createElement("span");
    span.textContent = choice;

    label.append(input, span);
    choicesBox.appendChild(label);
  });
}

function setMessage(text, type) {
  message.textContent = text;
  message.classList.remove("message-ok", "message-ng");
  if (type) message.classList.add(type);
}

quizForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const selected = new FormData(quizForm).get("answer");
  const question = questions[currentQuestion % questions.length];

  if (selected === question.answer) {
    hintText.textContent = "正解！このまま進もう。";
    setMessage("せいかい！1マスすすんだよ。", "message-ok");

    if (currentCell < totalCells) {
      currentCell += 1;
      placeCharacter("move");
    }

    if (currentCell === totalCells) {
      setMessage("ゴール！おめでとう！もう一度あそぶにはページを再読み込みしよう。", "message-ok");
      quizForm.querySelector("button").disabled = true;
      quizForm.querySelectorAll("input").forEach((i) => {
        i.disabled = true;
      });
      return;
    }

    currentQuestion += 1;
    quizForm.reset();
    showQuestion();
  } else {
    hintText.textContent = `ヒント: ${question.hint}`;
    setMessage("おしい！ヒントを見てもう一回。", "message-ng");
    placeCharacter("jump");
  }
});

buildBoard();
showQuestion();
