<?php
?><!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Dynamic Quiz Application</title>
  <link rel="stylesheet" href="assets/style.css" />
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js" defer></script>
  <script src="assets/questions.js" defer></script>
  <script src="assets/app.js" defer></script>
</head>
<body>
  <div class="app">
    <header class="app__header">
      <h1>Dynamic Quiz Application</h1>
      <p>Choose a category and difficulty, then start the quiz.</p>
    </header>

    <section id="setup" class="card">
      <div class="grid">
        <label>
          Category
          <select id="categorySelect"></select>
        </label>
        <label>
          Difficulty
          <select id="difficultySelect">
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </label>
        <label>
          Time per question (seconds)
          <input id="timePerQuestion" type="number" min="5" max="120" value="20" />
        </label>
      </div>
      <button id="startBtn" class="primary">Start Quiz</button>
    </section>

    <section id="quiz" class="card hidden">
      <div class="quiz__header">
        <div>
          <span id="progressText"></span>
          <h2 id="questionText"></h2>
        </div>
        <div class="timer">
          <span>Time Left</span>
          <strong id="timerDisplay">00:00</strong>
        </div>
      </div>

      <ul id="optionsList" class="options"></ul>

      <div class="nav">
        <div id="questionNav" class="nav__grid"></div>
        <div class="nav__actions">
          <button id="prevBtn" class="secondary">Previous</button>
          <button id="nextBtn" class="secondary">Next</button>
          <button id="submitBtn" class="primary">Submit</button>
        </div>
      </div>
    </section>

    <section id="results" class="card hidden">
      <h2>Result Analysis</h2>
      <div class="results__summary">
        <div class="summary__item">
          <span>Correct</span>
          <strong id="correctCount">0</strong>
        </div>
        <div class="summary__item">
          <span>Incorrect</span>
          <strong id="incorrectCount">0</strong>
        </div>
        <div class="summary__item">
          <span>Score</span>
          <strong id="scorePercent">0%</strong>
        </div>
        <div class="summary__item">
          <span>Total Time</span>
          <strong id="totalTime">0s</strong>
        </div>
      </div>

      <div class="charts">
        <div class="chart">
          <h3>Right vs Wrong</h3>
          <canvas id="scoreChart"></canvas>
        </div>
        <div class="chart">
          <h3>Time per Question</h3>
          <canvas id="timeChart"></canvas>
        </div>
        <div class="chart">
          <h3>Performance</h3>
          <canvas id="performanceChart"></canvas>
        </div>
      </div>

      <table class="table">
        <thead>
          <tr>
            <th>Question</th>
            <th>Your Answer</th>
            <th>Correct Answer</th>
            <th>Result</th>
            <th>Time Spent</th>
          </tr>
        </thead>
        <tbody id="resultTable"></tbody>
      </table>

      <button id="restartBtn" class="primary restart">Restart Quiz</button>
    </section>
  </div>
</body>
</html>
