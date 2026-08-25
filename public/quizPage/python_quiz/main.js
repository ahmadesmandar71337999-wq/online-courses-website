// Advanced Python Questions Dataset (15 Questions with Varied Correct Indices)
const quizData = [
  {
    question: "What is the Global Interpreter Lock (GIL) in CPython, and how does it affect execution?",
    options: [
      "It restricts memory usage to a single CPU thread across all process instances.",
      "It prevents garbage collection from running during asynchronous loop processing.",
      "It is a mutex that allows only one native thread to execute Python bytecodes at a time, preventing true multi-core parallel execution of CPU-bound tasks.",
      "It automatically converts multi-threaded programs into multi-processing routines."
    ],
    correct: 2 // Correct: C
  },
  {
    question: "What is the output of defining a function with a mutable default argument like def func(lst=[]): lst.append(1); return lst when called multiple times?",
    options: [
      "The default list is instantiated once at function definition time, mutating across subsequent calls ([1], [1, 1], etc.).",
      "A new empty list is created dynamically every time the function is invoked.",
      "Python raises a TypeError due to mutable default parameter rules.",
      "The list resets automatically as soon as the function scope finishes."
    ],
    correct: 0 // Correct: A
  },
  {
    question: "How does the __slots__ attribute optimize class instances in Python?",
    options: [
      "It locks class methods to read-only access.",
      "It suppresses the creation of __dict__ for instances, reducing memory consumption and preventing dynamic attribute assignment.",
      "It enables multi-threaded execution for class properties.",
      "It automatically compiles class attributes into C-struct variables."
    ],
    correct: 1 // Correct: B
  },
  {
    question: "What is the key behavioral difference between is and == operators in Python?",
    options: [
      "is compares memory addresses (object identity), whereas == compares evaluated values (equality).",
      "== is used strictly for primitive types, while is is used for object instances.",
      "is converts operands to string representations before performing evaluation.",
      "Both operators perform identical identity comparisons in CPython."
    ],
    correct: 0 // Correct: A
  },
  {
    question: "In Python decorators, what is the role of functools.wraps when decorating a function?",
    options: [
      "It optimizes decorator execution speed by compiling inner wrappers.",
      "It preserves the original function's metadata (name__name__, __doc__, and signature).",
      "It allows decorators to handle asynchronous async/await functions.",
      "It automatically handles exception catching inside wrapper scope."
    ],
    correct: 1 // Correct: B
  },
  {
    question: "What is the difference between a Generator (using yield) and a standard Function returning a List?",
    options: [
      "Generators perform deep copies of returned elements in background threads.",
      "Functions returning lists require less memory than Generators.",
      "Generators return an iterator yielding values on-demand lazily with low memory footprint, rather than constructing the full sequence in memory.",
      "Generators cannot be used within for loops."
    ],
    correct: 2 // Correct: C
  },
  {
    question: "What is the purpose of the Metaclass (type) in Python object-oriented architecture?",
    options: [
      "To restrict inheritance depth to one single parent class.",
      "A metaclass is a class of a class, defining how classes themselves are constructed and behaved.",
      "To automatically parse docstrings into JSON objects.",
      "To handle low-level C-extension memory deallocations."
    ],
    correct: 1 // Correct: B
  },{
    question: "How does context management (with statement) interact with Python objects under the hood?",
    options: [
      "It invokes the object's __enter__() and __exit__() dunder methods to safely manage setup and cleanup operations.",
      "It creates an isolated OS process thread to manage variable lifecycles.",
      "It forces garbage collection immediately upon block termination.",
      "It casts exception instances into silent runtime warnings."
    ],
    correct: 0 // Correct: A
  },
  {
    question: "What is the behavior of the Walrus Operator (:=) introduced in Python 3.8?",
    options: [
      "It performs strict bitwise operations between floating-point values.",
      "It allows variable assignment directly within an expression.",
      "It compares object identity while suppressing syntax errors.",
      "It creates immutable frozen sets during loop execution."
    ],
    correct: 1 // Correct: B
  },
  {
    question: "What does the asyncio event loop manage in Python asynchronous programming?",
    options: [
      "It distributes synchronous blocking tasks across all CPU cores automatically.",
      "It replaces OS threads with native GPU processing pipelines.",
      "It handles non-blocking I/O operations and schedules cooperative coroutines on a single thread.",
      "It converts synchronous function calls into multi-processing workers."
    ],
    correct: 2 // Correct: C
  },
  {
    question: "What is the difference between deepcopy() and copy() from Python's copy module?",
    options: [
      "copy() replicates object references, whereas deepcopy() creates recursively independent copies of compound objects and their children.",
      "deepcopy() works only on dictionaries, while copy() works on all data structures.",
      "copy() removes duplicate keys automatically during copying.",
      "Both methods perform identical shallow memory allocations."
    ],
    correct: 0 // Correct: A
  },
  {
    question: "In Python, what is Method Resolution Order (MRO) and which algorithm does CPython use to resolve it?",
    options: [
      "Depth-First Search (DFS) for single inheritance trees.",
      "The C3 Linearization algorithm to determine the order in which base classes are searched during attribute lookup in multiple inheritance.",
      "Breadth-First Search (BFS) to prevent circular module dependencies.",
      "A dynamic hash lookup table managed by the Garbage Collector."
    ],
    correct: 1 // Correct: B
  },
  {
    question: "What happens when you access an attribute managed by @property decorator in a Python class?",
    options: [
      "It executes the designated getter method behind the scenes while allowing syntax access like a standard attribute.",
      "It converts the attribute into a read-only global constant.",
      "It serializes the attribute into a JSON string automatically.",
      "It forces the attribute to be allocated on stack memory."
    ],
    correct: 0 // Correct: A
  },
  {
    question: "What is the purpose of *args and **kwargs in Python function definitions?",
    options: [
      "*args handles keyword arguments as a dictionary; **kwargs handles positional arguments as a tuple.",
      "*args passes a variable number of non-keyword (positional) arguments as a tuple, while **kwargs passes keyworded arguments as a dictionary.",
      "They enforce strict static type checking during function invocation.",
      "They allocate variable buffers on native C-level stack frames."
    ],
    correct: 1 // Correct: B
  },
  {
    question: "What is the result of evaluating bool([]), bool(0), and bool(None) in Python?",
    options: [
      "All three evaluate to True.",
      "All three evaluate to False due to Python's truth value testing rules.",
      "bool([]) is True, while the others are False.",
      "Throws a TypeError due to invalid type conversions."
    ],
    correct: 1 // Correct: B
  }
];// Quiz App State Variables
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

  questionCounterEl.textContent =` Question ${currentQuestionIndex + 1} of ${quizData.length}`;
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
    feedbackTextEl.textContent = "Outstanding! Exceptional understanding of CPython internals, memory optimization, GIL, and metaprogramming.";
  } else if (score >= 8) {
    feedbackTextEl.textContent = "Great job! Strong Python proficiency. Review decorators, async event loops, and MRO algorithms.";
  } else {
    feedbackTextEl.textContent = "Keep practicing! Spend time mastering generators, object identity vs equality, and context managers.";
  }
}

// Start on DOM Ready
document.addEventListener("DOMContentLoaded", initQuiz);