// Advanced HTML5 Questions Dataset
const quizData = [
  {
    question: "How does the 'async' attribute differ from 'defer' when loading external JavaScript scripts in HTML5?",
    options: [
      "Both pause parsing, but 'async' loads synchronously while 'defer' loads in parallel.",
      "'async' executes as soon as it is downloaded (may interrupt HTML parsing), whereas 'defer' executes only after the HTML document is fully parsed.",
      "'defer' executes as soon as downloaded, while 'async' waits for DOMContentLoaded event.",
      "There is no functional difference; 'defer' is just an obsolete syntax replaced by 'async'."
    ],
    correct: 1
  },
  {
    question: "When embedding inline SVG directly within an HTML5 document, which attribute is strictly required for the browser to render CSS namespace styling correctly inside the SVG element?",
    options: [
      "xmlns='http://www.w3.org/2000/svg'",
      "svg-version='1.1'",
      "xml:lang='en-US'",
      "No namespace attribute is required because HTML5 natively parses SVG elements within its own specification."
    ],
    correct: 3
  },
  {
    question: "According to HTML5 accessibility guidelines (WAI-ARIA), which semantic practice correctly links an input field with an error message container for screen readers?",
    options: [
      "Use 'aria-describedby' on the input pointing to the ID of the error element.",
      "Wrap both the input and error element inside a single <fieldset> tag.",
      "Use 'aria-labeledby' on the error text element pointing to the input ID.",
      "Set 'role='alert'' on the input element directly."
    ],
    correct: 0
  },
  {
    question: "What is the precise architectural difference between HTML5 LocalStorage and SessionStorage regarding cross-tab browser contexts?",
    options: [
      "LocalStorage is isolated per tab, while SessionStorage is shared across all tabs of the same origin.",
      "SessionStorage persists after tab closure if explicitly configured via Service Workers.",
      "LocalStorage is shared across all windows/tabs with the same origin, while SessionStorage is restricted strictly to the specific top-level window/tab context.",
      "Both storage mechanisms share data across top-level contexts, but SessionStorage automatically encrypts payload data."
    ],
    correct: 2
  },
  {
    question: "In HTML5 Web Components, how does the Light DOM interact with the Shadow DOM when using the <slot> element?",
    options: [
      "Light DOM elements replace the <slot> nodes entirely, destroying original references.",
      "Light DOM elements remain in the main document tree but are visually projected into the Shadow DOM insertion points defined by <slot>.",
      "Shadow DOM clones the Light DOM elements deep into the Shadow Root.",
      "The <slot> element requires custom JavaScript observers to bind DOM events manually."
    ],
    correct: 1
  },
  {
    question: "What happens when an HTML5 <canvas> element's dimensions are altered via CSS properties (width/height in style) instead of setting its DOM attributes directly?",
    options: [
      "The canvas grid dynamically recalculates its internal pixel buffer size.",
      "The canvas scales its rendered content like an image, causing blurry stretching and distorting the aspect ratio.",
      "The browser throws a DOMException error preventing 2D context rendering.",
      "The canvas automatically crops the drawing context without scaling."
    ],
    correct: 1
  },
  {
    question: "Which HTML5 API interface allows web applications to process and read raw file buffers selected via an <input type='file'> element asynchronously?",
    options: [
      "FileReader API",
      "FileSystemAccess Interface",
      "Fetch Streams API",
      "BlobBuffer API"],
    correct: 0
  },
  {
    question: "In the context of microdata and SEO in HTML5, which attributes are strictly used to declare an item scope and its schema type?",
    options: [
      "data-type and data-schema",
      "itemscope and itemtype",
      "meta-scope and meta-schema",
      "aria-type and aria-schema"
    ],
    correct: 1
  },
  {
    question: "What is the primary technical distinction between the HTML5 <picture> element and the srcset attribute on an <img> tag?",
    options: [
      "<img> with srcset allows art direction (different cropped images per breakpoint), while <picture> only provides resolution switching.",
      "<picture> allows explicit media query matching and alternative file formats (e.g., WEBP/AVIF), while srcset delegates resolution selection logic to the browser engine.",
      "<picture> loads image assets synchronously, whereas srcset processes them asynchronously.",
      "srcset is deprecated in modern HTML specifications in favor of <picture>."
    ],
    correct: 1
  },
  {
    question: "Regarding HTML5 video playback performance, what does setting the attribute preload='metadata' instruct the client browser to fetch?",
    options: [
      "The entire video file prior to user interaction.",
      "Only the first 10 seconds of the video data stream.",
      "Only essential information such as video duration, aspect ratio, and first frame dimensions.",
      "No video data or metadata until the user clicks the play button."
    ],
    correct: 2
  }
];

// Quiz App State Variables
let currentQuestionIndex = 0;
let score = 0;
let selectedOptionIndex = null;
let timeRemaining = 900; // 15 Minutes (in seconds)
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
}

// Option Selection Logic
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

  // Highlight Correct/Incorrect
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

  // Delay transition for smooth UI feedback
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
    feedbackTextEl.textContent = "Outstanding! Excellent grasp of HTML5 concepts and specifications.";
  } else if (score >= 5) {
    feedbackTextEl.textContent = "Good job! You have a solid understanding, but review a few edge cases.";
  } else {
    feedbackTextEl.textContent = "Keep practicing! Review HTML5 standards and browser internals.";
  }
}

// Start on DOM Ready
document.addEventListener("DOMContentLoaded", initQuiz);