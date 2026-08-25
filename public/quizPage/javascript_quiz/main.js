// Advanced JavaScript Questions Dataset (15 Questions)
const quizData = [
  {
    question: "What is the output of console.log(typeof typeof 1) in JavaScript?",
    options: [
      "\"number\"",
      "\"string\"",
      "\"undefined\"",
      "\"object\""
    ],
    correct: 1
  },
  {
    question: "How does the JavaScript Event Loop prioritize execution between Microtasks (Promises, process.nextTick) and Macrotasks (setTimeout, setInterval)?",
    options: [
      "Macrotasks are executed first before checking the microtask queue.",
      "The Event Loop executes all microtasks in the queue before processing the next macrotask.",
      "Microtasks and macrotasks are processed in a single unified FIFO queue.",
      "Microtasks are executed only when the main thread has been idle for more than 10ms."
    ],
    correct: 1
  },
  {
    question: "What happens when using Object.freeze() vs Object.seal() on a JavaScript object?",
    options: [
      "Object.freeze() prevents adding/deleting properties but allows modifying existing values; Object.seal() prevents all modifications.",
      "Object.seal() prevents adding or deleting properties while allowing modification of existing writable properties, whereas Object.freeze() prevents adding, deleting, OR modifying any properties.",
      "Both methods perform identical shallow immutability.",
      "Object.freeze() works recursively on nested objects, whereas Object.seal() works only at root level."
    ],
    correct: 1
  },
  {
    question: "What is the primary difference between Function.prototype.call() and Function.prototype.apply()?",
    options: [
      "call() binds arguments asynchronously, while apply() binds synchronously.",
      "call() accepts arguments individually separated by commas, while apply() accepts arguments as a single array.",
      "apply() modifies the original function reference, while call() creates a clone.",
      "There is no difference; apply() is an outdated alias for call()."
    ],
    correct: 1
  },
  {
    question: "What will console.log(0.1 + 0.2 === 0.3) evaluate to, and why?",
    options: [
      "true, because JavaScript performs exact mathematical evaluations.",
      "false, due to floating-point precision representation in IEEE 754 binary standard.",
      "undefined, because arithmetic comparisons require explicit type casting.",
      "NaN, because decimal operations return Not-a-Number."
    ],
    correct: 1
  },
  {
    question: "Which statement accurately describes JavaScript Closures?",
    options: [
      "A mechanism that isolates global variables from block scopes.",
      "A combination of a function bundled together with references to its surrounding lexical environment.",
      "A built-in method used to terminate asynchronous Promises.",
      "An internal browser feature that garbage collects unused variables."
    ],
    correct: 1
  },
  {
    question: "What is the result of executing console.log(a) when var a = 10 is declared later in the scope (Hoisting)?",
    options: [
      "Throws a ReferenceError: a is not defined.",
      "Prints undefined because variable declarations are hoisted without their initializations.",
      "Prints 10 because variable declarations and initializations are hoisted completely.",
      "Prints null."
    ],
    correct: 1
  },
  {
    question: "How does the Temporal Dead Zone (TDZ) affect variables declared with let and const?",
    options: [
      "They are not hoisted at all during compilation.",
      "They are hoisted to the top of their block scope but cannot be accessed until their line of declaration is executed, throwing a ReferenceError if accessed early.",
      "They are assigned null automatically until evaluated.","They bypass lexical scoping and default to global window properties."
    ],
    correct: 1
  },
  {
    question: "What is the behavioral purpose of the WeakMap object compared to a standard Map?",
    options: [
      "WeakMap keys must be objects and are held as weak references, allowing them to be garbage collected if no other reference exists.",
      "WeakMap allows primitive data types as keys while Map accepts only objects.",
      "WeakMap maintains key order based on insertion time.",
      "WeakMap automatically converts property keys into immutable Symbols."
    ],
    correct: 0
  },
  {
    question: "In strict mode ('use strict'), what value does this hold when a standard function is invoked without any explicit caller context?",
    options: [
      "The global window object.",
      "undefined",
      "An empty object {}.",
      "Throws a TypeError immediately."
    ],
    correct: 1
  },
  {
    question: "What will Promise.all([p1, p2, p3]) return if one of the promises rejects?",
    options: [
      "It resolves with an array containing the fulfilled values and the rejection error.",
      "It rejects immediately with the error of the first rejected promise, ignoring all other promises.",
      "It waits for all promises to settle before returning an array of status objects.",
      "It automatically retries the rejected promise up to 3 times."
    ],
    correct: 1
  },
  {
    question: "What is the role of JavaScript Generator Functions (function*) and the yield keyword?",
    options: [
      "To execute functions on background Web Worker threads concurrently.",
      "To pause function execution dynamically and resume it later, yielding intermediate values via an iterator.",
      "To bypass event loop blocking during complex mathematical calculations.",
      "To compile JavaScript code into WebAssembly bytecodes at runtime."
    ],
    correct: 1
  },
  {
    question: "What is the output of console.log([] == ![]) in JavaScript?",
    options: [
      "false",
      "true (due to type coercion rules converting both operands to number 0).",
      "Throws a TypeError.",
      "undefined"
    ],
    correct: 1
  },
  {
    question: "How does the debounce technique differ from throttle in event optimization?",
    options: [
      "debounce limits execution to once per fixed time interval, while throttle delays execution until the user stops triggering events.",
      "debounce delays execution until a specified time has elapsed since the last event trigger, whereas throttle enforces a maximum execution rate over time.",
      "Both techniques perform identical DOM repaint optimizations.",
      "throttle cancels previous network requests, while debounce queues them."
    ],
    correct: 1
  },
  {
    question: "What is the main benefit of using JavaScript Symbol primitive values?",
    options: [
      "They generate fast-indexing integer values for large arrays.",
      "They produce guaranteed unique identifiers that can be used as object property keys without risk of name collisions.",
      "They allow synchronous multi-threaded execution in Node.js.",
      "They automatically encrypt string values stored in LocalStorage."
    ],
    correct: 1
  }
];

// Quiz App State Variables
let currentQuestionIndex = 0;
let score = 0;
let selectedOptionIndex = null;
let timeRemaining = 900; // 15 Minutes (900 Seconds)
let timerInterval = null;

// DOM Elements
const questionCounterEl = document.getElementById("question-counter");
const questionTextEl = document.getElementById("question-text");
const optionsContainerEl = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const progressBarEl = document.getElementById("progress-bar");const timerEl = document.getElementById("timer");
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
    timerEl.textContent =`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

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

  if (score >= 12) {
    feedbackTextEl.textContent = "Outstanding! Exceptional mastery of core JavaScript engine internals, closures, and async features.";
  } else if (score >= 8) {
    feedbackTextEl.textContent = "Great job! Solid JS foundation. Review Event Loop dynamics and prototype methods to sharpen your skills.";
  } else {
    feedbackTextEl.textContent = "Keep practicing! Spend time practicing execution contexts, scoping, and advanced async concepts.";
  }
}

// Start on DOM Ready
document.addEventListener("DOMContentLoaded", initQuiz);