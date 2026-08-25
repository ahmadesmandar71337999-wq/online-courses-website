// Advanced Java Questions Dataset (15 Questions with Randomized Correct Indices)
const quizData = [
  {
    question: "What is the primary difference between JVM memory regions: the 'Heap' and the 'Stack'?",
    options: [
      "The Stack stores global static variables, whereas the Heap stores object instances.",
      "The Heap is thread-local memory for primitive types, while the Stack is shared across all threads.",
      "The Heap stores all object instances and class data, while each thread has its own Stack for local variables and method execution frames.",
      "The Stack is managed by Garbage Collection, whereas Heap memory must be manually deallocated."
    ],
    correct: 2 // Correct: C
  },
  {
    question: "How does the 'volatile' keyword affect variable read and write operations in Java multi-threading?",
    options: [
      "It guarantees that reads/writes are directly performed on main memory and prevents instruction reordering, ensuring visibility across threads.",
      "It locks the variable using a monitor mutex to guarantee full thread atomicity.",
      "It moves the variable into the Metaspace region for global thread access.",
      "It marks the variable as read-only after initial thread assignment."
    ],
    correct: 0 // Correct: A
  },
  {
    question: "What happens when System.gc() is called in Java application code?",
    options: [
      "The JVM halts execution immediately and forces complete garbage collection.",
      "It suggests that the JVM expend effort toward reclaiming unused memory, but execution timing is not guaranteed.",
      "It clears the Metaspace cache and restarts active thread pools.",
      "It throws an UnsupportedOperationException if called in production mode."
    ],
    correct: 1 // Correct: B
  },
  {
    question: "What is the key functional difference between HashMap and ConcurrentHashMap in Java?",
    options: [
      "HashMap allows null keys and values; ConcurrentHashMap locks the entire table on write operations.",
      "ConcurrentHashMap uses bucket/segment lock striping (or CAS operations) to allow thread-safe concurrent reads and updates without locking the full map.",
      "HashMap maintains element insertion order, while ConcurrentHashMap sorts keys automatically.",
      "ConcurrentHashMap stores entries strictly in off-heap native memory."
    ],
    correct: 1 // Correct: B
  },
  {
    question: "In Java functional programming, what is the purpose of the Optional<T> container class?",
    options: [
      "To enable multi-threaded parallel execution on Stream operations.",
      "To automatically convert primitive data types into object wrappers.",
      "To represent explicit return types that may or may not contain a non-null value, preventing NullPointerExceptions.",
      "To mark interface methods as optional for implementing classes."
    ],
    correct: 2 // Correct: C
  },
  {
    question: "What is the behavior of the final keyword when applied to a Java class declaration?",
    options: [
      "It prevents the class from being instantiated with the new operator.",
      "It makes all fields within the class automatically immutable.",
      "It restricts the class from being subclassed or inherited.",
      "It forces the compiler to load the class during JVM initialization."
    ],
    correct: 2 // Correct: C
  },
  {
    question: "What is the structural role of Java Garbage Collector's 'G1 Garbage Collector' (G1GC)?",
    options: [
      "It splits the heap into equal-sized regions and performs incremental, low-pause concurrent collection cycles.",
      "It relies exclusively on mark-and-sweep passes over a contiguous single heap segment.",
      "It disables GC pauses completely by running entirely on secondary GPU hardware.","It processes young generation objects using explicit C-style pointers."
    ],
    correct: 0 // Correct: A
  },
  {
    question: "Which feature was introduced in Java 14+ / Java 17 as immutable transparent data carriers?",
    options: [
      "Sealed Classes",
      "Virtual Threads",
      "Records (record)",
      "VarHandles"
    ],
    correct: 2 // Correct: C
  },
  {
    question: "What is the difference between Comparable<T> and Comparator<T> interfaces in Java?",
    options: [
      "Comparable provides natural ordering via compareTo(), while Comparator provides custom external ordering logic via compare().",
      "Comparator is used for sorting primitive arrays, whereas Comparable sorts Collection objects.",
      "Comparable requires lambda expressions, while Comparator requires anonymous classes.",
      "There is no difference; both belong to the java.lang package."
    ],
    correct: 0 // Correct: A
  },
  {
    question: "How do Virtual Threads (Project Loom) in Java 21 differ from traditional Platform Threads?",
    options: [
      "Virtual Threads execute directly on bare-metal hardware without JVM intervention.",
      "Platform threads run on off-heap memory, while Virtual Threads run on the stack.",
      "Virtual Threads are lightweight, managed by the JVM rather than OS threads, allowing millions of concurrent tasks with low memory overhead.",
      "Virtual Threads replace thread pools and disable async execution."
    ],
    correct: 2 // Correct: C
  },
  {
    question: "What is the outcome of attempting to modify a collection while iterating over it using a standard for-each loop in Java?",
    options: [
      "The element is successfully removed without side effects.",
      "A ConcurrentModificationException is thrown due to fail-fast iterator mechanics.",
      "The loop skips the next element silently.",
      "The operation triggers a dead-lock condition."
    ],
    correct: 1 // Correct: B
  },
  {
    question: "What is the purpose of the transient keyword when placed on a class variable?",
    options: [
      "It marks the variable as temporary and subject to immediate Garbage Collection.",
      "It prevents the variable from being initialized during class loading.",
      "It indicates that the variable should be ignored during object serialization.",
      "It allows the variable to be modified inside synchronized blocks only."
    ],
    correct: 2 // Correct: C
  },
  {
    question: "What is the difference between method 'Overloading' and method 'Overriding' in Java?",
    options: [
      "Overloading occurs at runtime (dynamic binding); Overriding occurs at compile-time (static binding).",
      "Overloading modifies parameter signatures in the same class; Overriding changes the method implementation in a subclass with the same signature.",
      "Overriding requires static methods, while Overloading requires abstract methods.",
      "Overloading requires interface implementation, whereas Overriding requires abstract class inheritance."
    ],
    correct: 1 // Correct: B
  },
  {
    question: "What does the Java Metaspace memory area store in Java 8 and later versions?",
    options: [
      "Live object instances allocated dynamically on the heap.",
      "Local variable references and method stack execution frames.",
      "Class metadata, method bytecode, and constant pools in native memory (replacing PermGen).",
      "Cached primitive array buffers."
    ],
    correct: 2 // Correct: C
  },
  {
    question: "What is the correct way to safely handle exceptions in Java using try-with-resources?",
    options: [
      "Resources must implement the java.lang.AutoCloseable interface to ensure automatic closing after execution.",
      "Resources must be declared as final static fields outside the try block.",
      "The catch block must explicitly invoke .close() on every resource handle.",
      "It requires a custom finalizer method inside the managed class."
    ],
    correct: 0 // Correct: A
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

  questionCounterEl.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
  questionTextEl.textContent = currentData.question;
  progressBarEl.style.width = `${((currentQuestionIndex) / quizData.length) * 100}%`;

  currentData.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.classList.add("option-btn");
    button.textContent =`${String.fromCharCode(65 + index)}. ${option}`;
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
    feedbackTextEl.textContent = "Outstanding! Masterful understanding of Java JVM memory management, multithreading, and modern features.";
  } else if (score >= 8) {
    feedbackTextEl.textContent = "Great job! Strong Java fundamentals. Review virtual threads, GC collectors, and concurrency locking.";
  } else {
    feedbackTextEl.textContent = "Keep practicing! Focus on JVM architecture, collections, and object serialization.";
  }
}

// Start on DOM Ready
document.addEventListener("DOMContentLoaded", initQuiz);