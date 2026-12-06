// Mock test data, copied exactly from part 9 of legacy/js/main.js.
// Each question: { question, options: [4 strings], answerIndex }.

// Test names used in history + readiness (defined once in readiness.js, re-exported here).
export { MOCK_TEST_NAMES } from "../utils/readiness.js";

// Open Trivia DB: 10 multiple-choice questions from category 18
// (Science: Computers). encode=url3986 means every string comes
// URL-encoded, so we decode it with decodeURIComponent.
export const CODING_TEST_API_URL = "https://opentdb.com/api.php?amount=10&category=18&type=multiple&encode=url3986";
export const FETCH_TIMEOUT_MS = 8000; // give up on a slow network after 8 seconds
export const FEEDBACK_DELAY_MS = 800; // how long the green/red feedback stays before moving on

// Aptitude Mock Test: 5 questions.
export const aptitudeQuestions = [
  {
    question: "If a train travels 60 km in 1.5 hours, what is its speed?",
    options: ["30 km/h", "40 km/h", "45 km/h", "50 km/h"],
    answerIndex: 1,
  },
  {
    question: "Find the next number in the series: 2, 4, 8, 16, ?",
    options: ["20", "24", "32", "18"],
    answerIndex: 2,
  },
  {
    question: "What is 15% of 200?",
    options: ["20", "25", "30", "35"],
    answerIndex: 2,
  },
  {
    question: "Choose the word closest in meaning to 'Abundant'.",
    options: ["Scarce", "Plentiful", "Empty", "Narrow"],
    answerIndex: 1,
  },
  {
    question: "A shopkeeper marks up a product by 20% and then gives a 10% discount. What is the net profit percentage?",
    options: ["8%", "10%", "12%", "6%"],
    answerIndex: 0,
  },
];

// Interview Basics Test: 5 HR questions, then 5 basic technical
// questions that come up in most campus interviews.
export const interviewQuestions = [
  {
    question: "What is the best way to answer \"Tell me about yourself\"?",
    options: [
      "Tell your full life story from childhood",
      "Give a short summary of your education, skills and goals that fit the job",
      "Talk only about your hobbies",
      "Say \"It's all in my resume\"",
    ],
    answerIndex: 1,
  },
  {
    question: "How should you answer \"What is your weakness?\"",
    options: [
      "Say you have no weaknesses",
      "Give a fake weakness like \"I work too hard\"",
      "Name a real weakness and explain how you are working to improve it",
      "Refuse to answer the question",
    ],
    answerIndex: 2,
  },
  {
    question: "What does the STAR method stand for?",
    options: [
      "Situation, Task, Action, Result",
      "Skills, Talent, Attitude, Results",
      "Start, Think, Answer, Repeat",
      "Strengths, Targets, Achievements, Reasons",
    ],
    answerIndex: 0,
  },
  {
    question: "What should you do when you don't know the answer to an interview question?",
    options: [
      "Make up an answer confidently",
      "Stay silent until the next question",
      "Change the topic to something you know",
      "Admit it honestly and explain how you would find the answer",
    ],
    answerIndex: 3,
  },
  {
    question: "Why should you research the company before an interview?",
    options: [
      "So you can give relevant answers and show real interest in the role",
      "So you can tell them what they are doing wrong",
      "It is not useful at all",
      "Only to find out the salary",
    ],
    answerIndex: 0,
  },
  {
    question: "What is the main difference between a process and a thread?",
    options: [
      "A thread is always faster than a process",
      "A process has its own memory space, while threads of the same process share memory",
      "A process can only run on one CPU, a thread on many",
      "There is no difference",
    ],
    answerIndex: 1,
  },
  {
    question: "What is the difference between a primary key and a foreign key?",
    options: [
      "Both mean the same thing",
      "A foreign key must be unique, a primary key need not be",
      "A primary key uniquely identifies a row; a foreign key refers to a primary key in another table",
      "A primary key is only used for passwords",
    ],
    answerIndex: 2,
  },
  {
    question: "In OOP, what is polymorphism?",
    options: [
      "Hiding data inside a class",
      "Creating many objects from one class",
      "Deleting unused objects automatically",
      "The same method name behaving differently depending on the object",
    ],
    answerIndex: 3,
  },
  {
    question: "What is a REST API?",
    options: [
      "A way for applications to talk over HTTP using methods like GET and POST on resources",
      "A database that stores web pages",
      "A programming language for servers",
      "A tool for designing user interfaces",
    ],
    answerIndex: 0,
  },
  {
    question: "What is the average time complexity of searching for a key in a hash table?",
    options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
    answerIndex: 2,
  },
];

// Backup questions for the Coding Basics Test, used whenever
// the online question bank can't be reached (offline, rate
// limited, or any other error) so the test always works.
export const codingFallbackQuestions = [
  {
    question: "Which data structure works on the 'Last In, First Out' (LIFO) principle?",
    options: ["Queue", "Stack", "Array", "Linked List"],
    answerIndex: 1,
  },
  {
    question: "What is the time complexity of binary search on a sorted array?",
    options: ["O(n)", "O(n log n)", "O(log n)", "O(1)"],
    answerIndex: 2,
  },
  {
    question: "Which keyword is used to define a function in Python?",
    options: ["func", "function", "define", "def"],
    answerIndex: 3,
  },
  {
    question: "In most programming languages, what index does the first element of an array have?",
    options: ["0", "1", "-1", "It depends on the array size"],
    answerIndex: 0,
  },
  {
    question: "What does HTML stand for?",
    options: ["Hyper Trainer Marking Language", "HyperText Markup Language", "HighText Machine Language", "Hyperlink and Text Management Language"],
    answerIndex: 1,
  },
  {
    question: "Which of these is NOT a loop in C or Java?",
    options: ["for", "while", "do-while", "repeat-until"],
    answerIndex: 3,
  },
  {
    question: "What is the value of 7 % 3 (the modulus operator)?",
    options: ["1", "2", "2.33", "0"],
    answerIndex: 0,
  },
  {
    question: "Which OOP concept means hiding internal details and exposing only what is needed?",
    options: ["Inheritance", "Polymorphism", "Encapsulation", "Recursion"],
    answerIndex: 2,
  },
  {
    question: "What does SQL stand for?",
    options: ["Structured Query Language", "Simple Question Language", "Sequential Query Logic", "Standard Quick Lookup"],
    answerIndex: 0,
  },
  {
    question: "A function that calls itself is called a...",
    options: ["Loop function", "Recursive function", "Static function", "Lambda function"],
    answerIndex: 1,
  },
];
