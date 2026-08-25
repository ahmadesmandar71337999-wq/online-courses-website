// Advanced C++ Questions Dataset (12 Questions)
const quizData = [
  {
    question: "What happens when a class destructor is NOT declared as 'virtual' in C++ and a derived class object is deleted through a base class pointer?",
    options: [
      "The derived class destructor is called first, followed by the base class destructor.",
      "Undefined behavior occurs, typically resulting in the derived class destructor not being called and memory/resource leaks.",
      "The program throws a runtime std::bad_cast exception.",
      "The compiler automatically adds virtual table dispatch at runtime."
    ],
    correct: 1
  },
  {
    question: "What is the primary difference between RAII (Resource Acquisition Is Initialization) smart pointers 'std::unique_ptr' and 'std::shared_ptr'?",
    options: [
      "std::unique_ptr represents exclusive ownership and cannot be copied, whereas std::shared_ptr uses reference counting for shared ownership.",
      "std::shared_ptr is stored on the stack while std::unique_ptr is stored on the global heap.",
      "std::unique_ptr requires thread locks for access, whereas std::shared_ptr is overhead-free.",
      "std::shared_ptr cannot be passed as a function argument."
    ],
    correct: 0
  },
  {
    question: "How does Move Semantics (std::move) optimize resource management in C++11 and later?",
    options: [
      "It creates a deep copy of heap resources asynchronously on a separate thread.",
      "It converts an lvalue to an rvalue reference, enabling the transfer (stealing) of internal pointers without allocating new heap memory.",
      "It forces the compiler to inline copy constructor function calls.",
      "It serializes object data directly into stack buffers."
    ],
    correct: 1
  },
  {
    question: "What is the function of the Virtual Method Table (vtable) in C++ polymorphism?",
    options: [
      "It allocates dynamic memory arrays during object instantiation.",
      "It is a compiler-generated lookup table of function pointers used to resolve dynamic (runtime) method dispatch for virtual functions.",
      "It stores template specialization parameters at compile time.",
      "It tracks reference counts for std::weak_ptr instances."
    ],
    correct: 1
  },
  {
    question: "What is the behavior of the constexpr specifier applied to a function in modern C++?",
    options: [
      "It guarantees that the function executes in multithreaded mode.",
      "It indicates that the evaluation of the function can occur at compile-time if all arguments are constant expressions.",
      "It makes the return value of the function immutable at runtime.",
      "It prevents function overloading in template specializations."
    ],
    correct: 1
  },
  {
    question: "What issue does the Rule of Five (or Rule of Zero) address in modern C++ resource management?",
    options: [
      "Ensuring that member functions are capped at five arguments maximum.",
      "Managing custom resource lifecycles by defining Destructor, Copy Constructor, Copy Assignment, Move Constructor, and Move Assignment.",
      "Restricting template inheritance depth to five nested levels.",
      "Preventing circular reference cycles in std::map containers."
    ],
    correct: 1
  },
  {
    question: "What is the difference between std::vector::reserve() and std::vector::resize()?",
    options: [
      "reserve() increases capacity without constructing elements, while resize() alters vector size and default-constructs/destroys elements.",
      "resize() affects capacity only, while reserve() appends new default elements.",
      "Both methods perform identical dynamic heap reallocations.",
      "reserve() can only shrink capacity, while resize() can only expand it."
    ],
    correct: 0},
  {
    question: "In C++ memory management, what is a key risk associated with using std::weak_ptr incorrectly?",
    options: [
      "It increments the strong reference count and prevents memory deallocation.",
      "Accessing its underlying pointer directly without calling .lock() or checking .expired() can lead to dangling reference access.",
      "It cannot be converted back into a std::shared_ptr.",
      "It automatically deallocates memory even if strong pointers still exist."
    ],
    correct: 1
  },
  {
    question: "What does SFINAE (Substitution Failure Is Not An Error) enable in C++ template metaprogramming?",
    options: [
      "It suppresses syntax errors during dynamic linkage.",
      "It allows template candidate evaluation to fail during overload resolution without aborting compilation, enabling template specialization filtering.",
      "It forces the compiler to convert templates into dynamic polymorphic classes.",
      "It optimizes memory layout of structure padding."
    ],
    correct: 1
  },
  {
    question: "What is the purpose of the noexcept specifier on a function declaration?",
    options: [
      "It prevents the function from returning any pointers.",
      "It informs the compiler that the function will not throw exceptions, enabling optimizations like std::move selection in vector reallocations.",
      "It converts runtime errors into compiler warnings.",
      "It automatically catches unhandled std::exception objects."
    ],
    correct: 1
  },
  {
    question: "What is Undefined Behavior (UB) in C++, and why is it critical to avoid?",
    options: [
      "A guaranteed compilation failure with clear error messages.",
      "A state where the C++ standard places no requirements on execution, leading to unpredictable program behavior, crashes, or security bugs.",
      "An internal exception caught automatically by the C++ runtime system.",
      "A performance penalty that slows down loop execution."
    ],
    correct: 1
  },
  {
    question: "How does std::atomic<T> ensure thread safety in concurrent C++ applications?",
    options: [
      "By locking a global system mutex around every variable access.",
      "By leveraging hardware-level atomic instructions to perform lock-free, race-condition-free read-modify-write operations.",
      "By delegating execution exclusively to OS worker threads.",
      "By converting heap variables into local thread-stack buffers."
    ],
    correct: 1
  }
];

// Quiz App State Variables
let currentQuestionIndex = 0;
let score = 0;
let selectedOptionIndex = null;
let timeRemaining = 720; // 12 Minutes (720 Seconds)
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
  const currentData = quizData[currentQuestionIndex];questionCounterEl.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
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

  if (score >= 10) {
    feedbackTextEl.textContent = "Outstanding! Exceptional understanding of memory management, move semantics, and low-level C++ mechanics.";
  } else if (score >= 6) {
    feedbackTextEl.textContent = "Great job! Strong C++ knowledge. Review smart pointers, RAII, and template metaprogramming.";
  } else {
    feedbackTextEl.textContent = "Keep practicing! Spend time reviewing dynamic memory allocation, virtual functions, and modern C++ features.";
  }
}

// Start on DOM Ready
document.addEventListener("DOMContentLoaded", initQuiz);