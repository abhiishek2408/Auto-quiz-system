const setupSection = document.getElementById("setup");
const quizSection = document.getElementById("quiz");
const resultsSection = document.getElementById("results");

const categorySelect = document.getElementById("categorySelect");
const difficultySelect = document.getElementById("difficultySelect");
const timePerQuestionInput = document.getElementById("timePerQuestion");

const startBtn = document.getElementById("startBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const restartBtn = document.getElementById("restartBtn");

const progressText = document.getElementById("progressText");
const questionText = document.getElementById("questionText");
const optionsList = document.getElementById("optionsList");
const timerDisplay = document.getElementById("timerDisplay");
const questionNav = document.getElementById("questionNav");

const correctCount = document.getElementById("correctCount");
const incorrectCount = document.getElementById("incorrectCount");
const scorePercent = document.getElementById("scorePercent");
const totalTime = document.getElementById("totalTime");
const resultTable = document.getElementById("resultTable");

let questions = [];
let currentIndex = 0;
let answers = [];
let timeSpent = [];
let questionStartTime = null;
let timerId = null;
let timePerQuestion = 20;
let isSubmitting = false;

const charts = {
  scoreChart: null,
  timeChart: null,
  performanceChart: null
};

function initCategories() {
  const categories = [...new Set(QUESTION_BANK.map((q) => q.category))];
  categorySelect.innerHTML = categories
    .map((category) => `<option value="${category}">${category}</option>`)
    .join("");
}

function filterQuestions() {
  const category = categorySelect.value;
  const difficulty = difficultySelect.value;
  questions = QUESTION_BANK.filter(
    (q) => q.category === category && q.difficulty === difficulty
  );
}

function startQuiz() {
  filterQuestions();
  if (questions.length === 0) {
    alert("No questions found for this selection.");
    return;
  }

  timePerQuestion = Number(timePerQuestionInput.value || 20);
  currentIndex = 0;
  answers = Array(questions.length).fill(null);
  timeSpent = Array(questions.length).fill(0);

  setupSection.classList.add("hidden");
  resultsSection.classList.add("hidden");
  quizSection.classList.remove("hidden");

  buildQuestionNav();
  renderQuestion();
}

function buildQuestionNav() {
  questionNav.innerHTML = "";
  questions.forEach((_, index) => {
    const btn = document.createElement("button");
    btn.textContent = index + 1;
    btn.addEventListener("click", () => {
      saveTimeSpent();
      currentIndex = index;
      renderQuestion();
    });
    questionNav.appendChild(btn);
  });
}

function renderQuestion() {
  const question = questions[currentIndex];
  progressText.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  questionText.textContent = question.question;
  optionsList.innerHTML = "";

  question.options.forEach((option) => {
    const li = document.createElement("li");
    li.className = "option";
    li.textContent = option;
    li.dataset.correct = String(option === question.answer);
    li.addEventListener("click", () => selectOption(option));
    if (answers[currentIndex] === option) {
      li.classList.add("selected");
    }
    optionsList.appendChild(li);
  });

  updateNavButtons();
  updateQuestionNavState();
  resetTimer();
}

function selectOption(option) {
  answers[currentIndex] = option;
  [...optionsList.children].forEach((li) => {
    li.classList.toggle("selected", li.textContent === option);
  });

  if (currentIndex === questions.length - 1 && !isSubmitting) {
    isSubmitting = true;
    setTimeout(submitQuiz, 300);
  }
}

function updateNavButtons() {
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === questions.length - 1;
}

function updateQuestionNavState() {
  [...questionNav.children].forEach((btn, index) => {
    btn.classList.toggle("active", index === currentIndex);
  });
}

function resetTimer() {
  clearInterval(timerId);
  let remaining = timePerQuestion;
  questionStartTime = Date.now();
  timerDisplay.textContent = formatTime(remaining);

  timerId = setInterval(() => {
    remaining -= 1;
    timerDisplay.textContent = formatTime(remaining);
    if (remaining <= 0) {
      clearInterval(timerId);
      if (answers[currentIndex] === null) {
        answers[currentIndex] = questions[currentIndex].options[0];
      }
      saveTimeSpent();
      moveNext();
    }
  }, 1000);
}

function saveTimeSpent() {
  if (!questionStartTime) return;
  const elapsed = Math.min(
    timePerQuestion,
    Math.ceil((Date.now() - questionStartTime) / 1000)
  );
  timeSpent[currentIndex] = elapsed;
  questionStartTime = null;
}

function moveNext() {
  if (currentIndex < questions.length - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    submitQuiz();
  }
}

function submitQuiz() {
  questions.forEach((question, index) => {
    if (answers[index] === null) {
      answers[index] = question.options[0];
    }
  });
  saveTimeSpent();
  clearInterval(timerId);
  quizSection.classList.add("hidden");
  resultsSection.classList.remove("hidden");
  renderResults();
  isSubmitting = false;
}

function renderResults() {
  const detailedResults = questions.map((question, index) => {
    const selected = answers[index];
    const isCorrect = selected === question.answer;
    return {
      question: question.question,
      selected: selected ?? "No Answer",
      correct: question.answer,
      isCorrect,
      time: timeSpent[index] || timePerQuestion
    };
  });

  const correct = detailedResults.filter((r) => r.isCorrect).length;
  const incorrect = detailedResults.length - correct;
  const percentage = Math.round((correct / detailedResults.length) * 100);
  const total = detailedResults.reduce((sum, r) => sum + r.time, 0);

  correctCount.textContent = correct;
  incorrectCount.textContent = incorrect;
  scorePercent.textContent = `${percentage}%`;
  totalTime.textContent = `${total}s`;

  resultTable.innerHTML = detailedResults
    .map(
      (result) => `
        <tr>
          <td>${result.question}</td>
          <td>${result.selected}</td>
          <td>${result.correct}</td>
          <td class="${result.isCorrect ? "success" : "danger"}">
            ${result.isCorrect ? "Correct" : "Incorrect"}
          </td>
          <td>${result.time}s</td>
        </tr>
      `
    )
    .join("");

  renderCharts(correct, incorrect, detailedResults, percentage);
}

function renderCharts(correct, incorrect, detailedResults, percentage) {
  const timeLabels = detailedResults.map((_, index) => `Q${index + 1}`);
  const timeValues = detailedResults.map((r) => r.time);

  if (charts.scoreChart) charts.scoreChart.destroy();
  if (charts.timeChart) charts.timeChart.destroy();
  if (charts.performanceChart) charts.performanceChart.destroy();

  charts.scoreChart = new Chart(document.getElementById("scoreChart"), {
    type: "doughnut",
    data: {
      labels: ["Correct", "Incorrect"],
      datasets: [
        {
          data: [correct, incorrect],
          backgroundColor: ["#16a34a", "#dc2626"]
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: "bottom" } }
    }
  });

  charts.timeChart = new Chart(document.getElementById("timeChart"), {
    type: "bar",
    data: {
      labels: timeLabels,
      datasets: [
        {
          label: "Seconds",
          data: timeValues,
          backgroundColor: "#4a6cf7"
        }
      ]
    },
    options: {
      responsive: true,
      scales: { y: { beginAtZero: true } }
    }
  });

  charts.performanceChart = new Chart(document.getElementById("performanceChart"), {
    type: "line",
    data: {
      labels: timeLabels,
      datasets: [
        {
          label: "Performance %",
          data: timeLabels.map(() => percentage),
          borderColor: "#0ea5e9",
          backgroundColor: "rgba(14, 165, 233, 0.2)",
          fill: true,
          tension: 0.3
        }
      ]
    },
    options: {
      responsive: true,
      scales: { y: { beginAtZero: true, max: 100 } }
    }
  });
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

startBtn.addEventListener("click", startQuiz);
prevBtn.addEventListener("click", () => {
  saveTimeSpent();
  currentIndex -= 1;
  renderQuestion();
});
nextBtn.addEventListener("click", () => {
  saveTimeSpent();
  moveNext();
});
submitBtn.addEventListener("click", submitQuiz);
restartBtn.addEventListener("click", () => {
  setupSection.classList.remove("hidden");
  resultsSection.classList.add("hidden");
  isSubmitting = false;
});

document.addEventListener("DOMContentLoaded", initCategories);
