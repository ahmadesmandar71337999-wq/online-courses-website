// Advanced CSS3 Questions Dataset
const quizData = [
  {
    question: "How is CSS specificity calculated when determining which rule overrides another on an element with class '.card' and inline style 'color: red'?",
    options: [
      "ID selectors outweigh inline styles if combined with !important.",
      "Inline styles carry a specificity value of (1,0,0,0), overriding class selectors (0,0,1,0) and ID selectors (0,1,0,0) unless !important is used.",
      "Class selectors and ID selectors have equal specificity if defined later in the stylesheet.",
      "Attribute selectors have higher specificity than ID selectors."
    ],
    correct: 1
  },
  {
    question: "What is the exact behavioral difference between 'display: none' and 'visibility: hidden' regarding CSS rendering and layout flow?",
    options: [
      "'display: none' keeps the element in the accessibility tree, while 'visibility: hidden' removes it entirely.",
      "'visibility: hidden' removes the element from the DOM layout flow, whereas 'display: none' reserves its original space.",
      "'display: none' removes the element completely from the document layout flow, while 'visibility: hidden' renders the element invisible but retains its original space.",
      "Both properties behave identically in modern flexbox and grid containers."
    ],
    correct: 2
  },
  {
    question: "In CSS Grid, what does the track sizing expression 'grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))' do when container width expands?",
    options: [
      "It creates fixed 250px columns and leaves empty white space on the right.",
      "It stretches existing columns to fill the available space while automatically collapsing empty tracks when space shrinks.",
      "It forces columns to wrap into a single vertical column regardless of screen width.",
      "It retains empty invisible grid tracks even if no grid items occupy them."
    ],
    correct: 1
  },
  {
    question: "How does the 'contain: layout paint;' CSS property improve rendering performance in web applications?",
    options: [
      "It enables GPU hardware acceleration for basic text animations.",
      "It isolates the element's subtree from the rest of the document, ensuring changes inside do not trigger reflows or repaints outside.",
      "It forces the browser to render elements synchronously before JavaScript execution.",
      "It dynamically compresses background raster images before rendering."
    ],
    correct: 1
  },
  {
    question: "What is the result of applying 'flex: 1 0 auto;' to a flex item inside a flex container?",
    options: [
      "flex-grow: 1, flex-shrink: 0, flex-basis: auto (item grows to fill space, cannot shrink below its content size).",
      "flex-grow: 0, flex-shrink: 1, flex-basis: auto (item does not grow but shrinks automatically).",
      "flex-grow: 1, flex-shrink: 1, flex-basis: 0px (item takes equal percentage width).",
      "flex-grow: 0, flex-shrink: 0, flex-basis: 100% (item acts as a full-width block)."
    ],
    correct: 0
  },
  {
    question: "Which stacking context rule applies when an element has 'opacity: 0.99' and 'z-index: 10', compared to an element with 'z-index: 9999' without opacity or transform properties?",
    options: [
      "The element with z-index: 9999 always renders on top regardless of parent stacking contexts.",
      "Applying opacity less than 1 creates a new stacking context, rendering its internal z-index relative only to that context.",
      "Opacity creates no stacking context; only absolute positioning affects z-index hierarchy.",
      "z-index is completely disabled on elements with an opacity property applied."
    ],
    correct: 1
  },
  {
    question: "What does the pseudo-class selector ':where(.card, .sidebar)' achieve compared to ':is(.card, .sidebar)'?",options: [
      "':where()' always targets child elements, while ':is()' targets parent elements.",
      "':where()' has a specificity of 0, whereas ':is()' inherits the specificity of its most specific argument.",
      "':is()' ignores invalid selectors in the list, while ':where()' breaks the entire rule.",
      "There is no difference in specificity; both selector types act as simple aliases."
    ],
    correct: 1
  },
  {
    question: "When creating smooth GPU-accelerated CSS animations, which combination of properties avoids triggering expensive Layout (Reflow) operations?",
    options: [
      "top, left, width, height",
      "margin-left, padding-top, line-height",
      "transform (translate/scale) and opacity",
      "background-color and border-radius"
    ],
    correct: 2
  },
  {
    question: "How does the 'clamp(1rem, 2.5vw, 2rem)' function compute dynamic font sizing across viewport widths?",
    options: [
      "It fixes font size strictly at 2.5vw across all device dimensions.",
      "It sets a fluid font size of 2.5vw, constrained between a minimum of 1rem and a maximum of 2rem.",
      "It cycles between 1rem, 2.5vw, and 2rem based on orientation changes.",
      "It calculates font scaling using CSS custom variables only."
    ],
    correct: 1
  },
  {
    question: "What is the architectural purpose of CSS Logical Properties like 'margin-inline-start' instead of 'margin-left'?",
    options: [
      "To optimize rendering engine speed on modern WebKit browsers.",
      "To support internationalization (RTL vs LTR layout directions) without rewriting directional margins.",
      "To allow animations on margin properties using CSS transitions.",
      "To prevent margin collapsing between vertical block elements."
    ],
    correct: 1
  }
];

// Quiz App State Variables
let currentQuestionIndex = 0;
let score = 0;
let selectedOptionIndex = null;
let timeRemaining = 900; // 15 Minutes
let timerInterval = null;

// DOM Elements
const questionCounterEl = document.getElementById("question-counter");
const questionTextEl = document.getElementById("question-text");
const optionsContainerEl = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const progressBarEl = document.getElementById("progress-bar");
const timerEl = document.getElementById("timer");
const quizCardEl = document.getElementById("quiz-card");
const resultsScreenEl = document.getElementById("results-screen");
const finalScoreEl = document.getElementById("final-score");
const feedbackTextEl = document.getElementById("feedback-text");

// Initialize Quiz
function initQuiz() {
  startTimer();
  loadQuestion();
}

// Timer Functionality
function startTimer() {
  timerInterval = setInterval(() => {
    timeRemaining--;
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    timerEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

    if (timeRemaining <= 0) {
      clearInterval(timerInterval);
      endQuiz();
    }
  }, 1000);
}

// Load Question Content
function loadQuestion() {
  resetState();
  const currentData = quizData[currentQuestionIndex];

  questionCounterEl.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
  questionTextEl.textContent = currentData.question;
  progressBarEl.style.width = `${((currentQuestionIndex) / quizData.length) * 100}%`;

  currentData.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.classList.add("option-btn");
    button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
    button.addEventListener("click", () => selectOption(index, button));
    optionsContainerEl.appendChild(button);
  });
}

// Reset Options and Controls
function resetState() {
  selectedOptionIndex = null;
  nextBtn.disabled = true;
  optionsContainerEl.innerHTML = "";
}// Option Selection Logic
function selectOption(index, button) {
  const allButtons = optionsContainerEl.querySelectorAll(".option-btn");
  allButtons.forEach(btn => btn.classList.remove("selected"));

  selectedOptionIndex = index;
  button.classList.add("selected");
  nextBtn.disabled = false;
}

// Next Button Handler
nextBtn.addEventListener("click", () => {
  if (selectedOptionIndex === null) return;

  const currentData = quizData[currentQuestionIndex];
  const allButtons = optionsContainerEl.querySelectorAll(".option-btn");

  allButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === currentData.correct) {
      btn.classList.add("correct");
    } else if (idx === selectedOptionIndex) {
      btn.classList.add("incorrect");
    }
  });

  if (selectedOptionIndex === currentData.correct) {
    score++;
  }

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
      loadQuestion();
    } else {
      endQuiz();
    }
  }, 1200);
});

// Finish Quiz & Show Results
function endQuiz() {
  clearInterval(timerInterval);
  progressBarEl.style.width = "100%";
  quizCardEl.classList.add("hidden");
  resultsScreenEl.classList.remove("hidden");

  finalScoreEl.textContent = score;

  if (score >= 8) {
    feedbackTextEl.textContent = "Outstanding! Exceptional mastery of advanced CSS3 architecture and layout systems.";
  } else if (score >= 5) {
    feedbackTextEl.textContent = "Good job! Strong understanding of fundamentals, with room to refine edge cases.";
  } else {
    feedbackTextEl.textContent = "Keep practicing! Focus on layout models, specificity rules, and rendering optimization.";
  }
}

// Start on DOM Ready
document.addEventListener("DOMContentLoaded", initQuiz);