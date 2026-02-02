const startBtn = document.getElementById("start-btn");
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const currentEl = document.getElementById("current");
const totalEl = document.getElementById("total");
const scoreValueEl = document.getElementById("score-value");
const finalScoreEl = document.getElementById("final-score");

const questions = [
  {
    text: "Which planet is known as the Red Planet?",
    choices: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: 1,
  },
  {
    text: "What is the capital of France?",
    choices: ["Madrid", "Berlin", "Paris", "Rome"],
    answer: 2,
  },
  {
    text: "Which language runs in the browser?",
    choices: ["Python", "C++", "JavaScript", "Java"],
    answer: 2,
  },
  {
    text: "What does CSS stand for?",
    choices: [
      "Cascading Style Sheets",
      "Computer Style System",
      "Creative Style Sheets",
      "Control Style Syntax",
    ],
    answer: 0,
  },
];

let currentIndex = 0;
let score = 0;
let answered = false;

function init() {
  // set totals and reset UI
  const totalElLocal = document.getElementById("total");
  const scoreValLocal = document.getElementById("score-value");
  if (totalElLocal) totalElLocal.textContent = questions.length;
  if (scoreValLocal) scoreValLocal.textContent = 0;
}

function startQuiz() {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  currentIndex = 0;
  score = 0;
  answered = false;
  init();
  showQuestion();
}

function showQuestion() {
  answered = false;
  nextBtn.classList.add("hidden");
  const q = questions[currentIndex];
  questionText.textContent = q.text;
  optionsList.innerHTML = "";
  q.choices.forEach((choice, idx) => {
    const li = document.createElement("li");
    li.className = "option";
    li.tabIndex = 0;
    li.dataset.index = idx;
    li.textContent = choice;
    li.addEventListener("click", onSelect);
    li.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") onSelect(e);
    });
    optionsList.appendChild(li);
  });
  document.getElementById("current").textContent = currentIndex + 1;
  const scoreEl = document.getElementById("score-value");
  if (scoreEl) scoreEl.textContent = score;
}

function onSelect(e) {
  if (answered) return;
  const target = e.currentTarget || e.target;
  const choiceIdx = Number(target.dataset.index);
  const correctIdx = questions[currentIndex].answer;
  answered = true;
  Array.from(optionsList.children).forEach((li) => {
    const idx = Number(li.dataset.index);
    li.classList.remove("correct", "wrong");
    if (idx === correctIdx) li.classList.add("correct");
    if (idx === choiceIdx && idx !== correctIdx) li.classList.add("wrong");
    li.removeEventListener("click", onSelect);
  });
  if (choiceIdx === correctIdx) {
    score += 1;
    const s = document.getElementById("score-value");
    if (s) s.textContent = score;
  }
  nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  if (!answered) return;
  currentIndex += 1;
  if (currentIndex >= questions.length) showResults();
  else showQuestion();
}

function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  if (finalScoreEl) finalScoreEl.textContent = score + "/" + questions.length;
}

function restartQuiz() {
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
}

// Wire events
startBtn && startBtn.addEventListener("click", startQuiz);
nextBtn && nextBtn.addEventListener("click", nextQuestion);
restartBtn && restartBtn.addEventListener("click", restartQuiz);

init();
