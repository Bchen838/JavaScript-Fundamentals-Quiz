const questionContainer = document.getElementById("question-container");
const optionsContainer = document.getElementById("options-container");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");
const scoreContainer = document.getElementById("score-container");
const score = document.getElementById("score");
const quizContainer = document.getElementById("quiz-container");




const quizData = [
    {question: "Which keyword should be used by default to declare variables in JavaScript?", options: ["var", "let", "const", "define"], answer: 1}, 
    {question: "What is the main difference between let and var", options: ["let is faster than var", "var is block-scoped, let is function-scoped", "let is block-scoped, var is function-scoped", "they behave the same"], answer: 2},  
    {question: "What will be the output of the following code: console.log(0.1 + 0.2 === 0.3);?", options: ["true", "false", "undefined", "NaN"], answer: 1}, 
    {question: "Which method is used to add an element to the end of an array in JavaScript?", options: ["push()", "pop()", "shift()", "unshift()"], answer: 0}
];



let currentQuestionIndex = 0;
let userScore = 0;

function loadQuestion() {
  questionContainer.textContent =
    quizData[currentQuestionIndex].question;

  optionsContainer.innerHTML = "";

  quizData[currentQuestionIndex].options.forEach((option, index) => {
    const button = document.createElement("button");
    button.textContent = option;

    button.addEventListener("click", () => handleAnswer(index));

    optionsContainer.appendChild(button);
  });

  nextButton.classList.add("hidden");
}

function handleAnswer(selectedIndex) {
  const correctIndex = quizData[currentQuestionIndex].answer;
  const buttons = optionsContainer.querySelectorAll("button");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === correctIndex) {
      button.style.backgroundColor = "green";
    }

    if (index === selectedIndex && selectedIndex !== correctIndex) {
      button.style.backgroundColor = "red";
    }
  });

  if (selectedIndex === correctIndex) {
    userScore++;
  }

  nextButton.classList.remove("hidden");
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex < quizData.length) {
    loadQuestion();
  } else {
    showScore();
  }
});


function showScore() {
  quizContainer.classList.add("hidden");
  scoreContainer.classList.remove("hidden");

  score.textContent = `You scored ${userScore} out of ${quizData.length}`;
}


restartButton.addEventListener("click", () => {
  currentQuestionIndex = 0;
  userScore = 0;

  scoreContainer.classList.add("hidden");
  quizContainer.classList.remove("hidden");

  loadQuestion();
});

loadQuestion();

