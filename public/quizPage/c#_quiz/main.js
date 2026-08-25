// Advanced C# Questions Dataset (12 Questions)
const quizData = [
  {
    question: "What is the primary architectural difference between a 'struct' (value type) and a 'class' (reference type) in C# regarding memory allocation?",
    options: [
      "Structs are always stored on the Large Object Heap (LOH), while classes are stored on the Gen 0 Heap.",
      "Structs are allocated on the stack (or inline in containing objects) and copied by value, whereas classes are allocated on the managed heap and accessed by reference.",
      "Classes support interfaces, whereas structs cannot implement any interfaces.",
      "Structs support inheritance trees, whereas classes are implicitly sealed."
    ],
    correct: 1
  },
  {
    question: "How does the 'async' and 'await' pattern operate under the hood in C# when an asynchronous operation is awaited?",
    options: [
      "It creates a new OS thread for every awaited asynchronous task.",
      "The compiler transforms the method into a state machine, yielding control back to the caller while registering a continuation callback.",
      "It blocks the calling thread synchronously until the task completes.",
      "It delegates task execution exclusively to garbage collection worker threads."
    ],
    correct: 1
  },
  {
    question: "What is the difference between 'IEnumerable<T>' and 'IQueryable<T>' when querying data via Entity Framework Core?",
    options: [
      "IEnumerable<T> executes queries directly on the database server, while IQueryable<T> executes in local memory.",
      "IQueryable<T> builds an expression tree to execute filtering on the database server (SQL generation), while IEnumerable<T> evaluates filtering in-memory after fetching data.",
      "IEnumerable<T> supports async operations, whereas IQueryable<T> does not.",
      "There is no difference; IQueryable<T> is just an obsolete alias for IEnumerable<T>."
    ],
    correct: 1
  },
  {
    question: "What does the 'yield return' statement do when implemented inside a method returning 'IEnumerable<int>'?",
    options: [
      "It generates a complete list in memory before returning control to the caller.",
      "It implements deferred execution (state machine), returning each item one at a time as requested during iteration.",
      "It terminates loop execution immediately and throws an InvalidOperationException.",
      "It executes the method on a secondary thread asynchronously."
    ],
    correct: 1
  },
  {
    question: "In C# Dependency Injection, what is the lifespan behavior of a service registered with 'AddScoped()' in ASP.NET Core?",
    options: [
      "A single instance is created and shared across the entire application lifetime.",
      "A new instance is created every single time it is requested from the service container.",
      "A single instance is created once per HTTP request and shared across all components within that same request.",
      "An instance is created and persisted strictly per thread execution context."
    ],
    correct: 2
  },
  {
    question: "What is the key behavioral difference between the 'ref', 'out', and 'in' parameter modifiers in C#?",
    options: [
      "'out' requires initialization before passing, 'ref' must be assigned inside the method, and 'in' creates a deep copy.",
      "'ref' requires the variable to be initialized before being passed, 'out' requires the variable to be assigned before the method returns, and 'in' passes by reference for read-only access.",
      "'in' allows modification inside the method, while 'ref' restricts modification.",
      "All three modifiers allow uninitialized variables to be passed without restriction."
    ],
    correct: 1
  },
  {
    question: "How does Garbage Collection (GC) manage memory across Generations (Gen 0, Gen 1, Gen 2) in .NET?",options: [
      "Objects surviving GC collections are promoted to higher generations, with Gen 0 collected most frequently and Gen 2 holding long-lived objects.",
      "Gen 2 objects are collected first, followed by Gen 1 and Gen 0.",
      "Large objects (>85,000 bytes) are allocated directly into Gen 0 for fast compaction.",
      "Garbage collection collects all generations simultaneously during every GC cycle."
    ],
    correct: 0
  },
  {
    question: "What is the purpose of C# 'record' types introduced in C# 9.0?",
    options: [
      "To replace standard classes for defining UI controller actions.",
      "To provide reference types with built-in value-based equality semantics and immutable data modeling support using 'init' accessors.",
      "To force automatic database synchronization in ORM frameworks.",
      "To prevent garbage collection for high-performance memory blocks."
    ],
    correct: 1
  },
  {
    question: "When should you implement the 'IDisposable' interface and the Garbage Collector Finalizer pattern in C#?",
    options: [
      "To clean up managed memory references like string variables.",
      "To explicitly release unmanaged resources (e.g., file handles, database connections, sockets) deterministically.",
      "To prevent null reference exceptions during thread execution.",
      "To speed up Gen 0 collection cycles in ASP.NET applications."
    ],
    correct: 1
  },
  {
    question: "What is the output of pattern matching using 'is null' versus the traditional equality operator '== null' when '==' is overloaded?",
    options: [
      "'== null' bypasses custom overloaded operator logic, while 'is null' invokes operator overloading.",
      "'is null' uses pattern matching and guarantees a strict reference check bypassing any custom '==' operator overloading.",
      "Both expressions execute identical operator overloading methods.",
      "'is null' throws a NullReferenceException if applied to value types."
    ],
    correct: 1
  },
  {
    question: "What is covariance and contravariance in C# generics (using 'out T' and 'in T')?",
    options: [
      "Covariance (out) allows passing derived types as method parameters, while Contravariance (in) allows returning base types.",
      "Covariance (out) enables using a more derived type than originally specified as a return type, while Contravariance (in) enables using a more generic (base) type as an input parameter.",
      "Covariance restricts generic types to value structs only.",
      "Contravariance converts reference types into value types automatically."
    ],
    correct: 1
  },
  {
    question: "What feature does 'Span<T>' and 'Memory<T>' provide in modern high-performance .NET applications?",
    options: [
      "They allow safe, allocation-free, contiguous memory representation and slicing for array buffers and unmanaged memory without extra heap overhead.",
      "They automatically multithread array processing using GPU pipelines.",
      "They replace standard LINQ queries with SQL-compiled execution steps.",
      "They compress string buffers in memory automatically."
    ],
    correct: 0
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
}// Timer Functionality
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
    feedbackTextEl.textContent = "Outstanding! Comprehensive mastery of C#, .NET memory management, and advanced features.";
  } else if (score >= 6) {
    feedbackTextEl.textContent = "Great job! Solid C# knowledge. Review asynchronous state machines and LINQ expression trees.";
  } else {
    feedbackTextEl.textContent = "Keep practicing! Spend time reviewing value vs reference types, GC performance, and generics.";
  }
}

// Start on DOM Ready
document.addEventListener("DOMContentLoaded", initQuiz);