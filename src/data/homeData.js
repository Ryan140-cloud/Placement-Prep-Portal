// All the repeated content of the Home page, kept as plain data.
// Components loop over these arrays with .map() instead of repeating markup.

// Hero typing effect words.
export const HERO_TYPING_WORDS = [
  "TCS NQT", "Infosys", "Wipro", "Accenture",
  "Cognizant", "Capgemini", "Software Engineer", "Data Analyst",
];

// Search chips: label shown, term sent to /resources?q=...
export const SEARCH_CHIPS = [
  { term: "DSA", label: "DSA" },
  { term: "Java", label: "Java" },
  { term: "Aptitude", label: "Aptitude" },
  { term: "HR", label: "HR Interview" },
  { term: "DBMS", label: "DBMS" },
];

// Stats strip: the number counts up, the suffix ("+") is added after it.
export const STATS = [
  { label: "Placement Topics", value: 9, suffix: "+" },
  { label: "Preparation Paths", value: 4, suffix: "+" },
  { label: "Practice Resources", value: 20, suffix: "+" },
  { label: "Complete Portal", value: 1, suffix: "" },
];

export const CATEGORIES = [
  { title: "Aptitude & Reasoning", items: ["Quantitative Aptitude", "Logical Reasoning", "Verbal Ability"] },
  { title: "Coding & Programming", items: ["C", "C++", "Java", "Python", "JavaScript"] },
  { title: "DSA", items: ["Arrays & Strings", "Searching & Sorting", "Stack & Queue", "Linked List"] },
  { title: "Interview Preparation", items: ["Technical Interview", "HR Interview", "Common Questions"] },
];

// Feature cards. "to" = router path, "hash" = in-page anchor (mock tests).
export const FEATURES = [
  { num: "01", icon: "📊", title: "Aptitude & Reasoning", text: "Quantitative aptitude, logical reasoning and verbal ability practice sets.", to: "/resources" },
  { num: "02", icon: "💻", title: "Coding & DSA", text: "Programming fundamentals, algorithms and data structures, topic by topic.", to: "/resources" },
  { num: "03", icon: "🎤", title: "Interview Preparation", text: "Technical interview prep alongside HR round guidance and common questions.", to: "/resources" },
  { num: "04", icon: "📝", title: "Mock Tests", text: "Placement-style practice tests to simulate the real recruitment drive.", hash: "#mock-tests" },
];

// The test name shown on each company's "Practice ... test" button.
export const PRACTICE_TEST_NAMES = {
  aptitude: "Aptitude",
  coding: "Coding Basics",
  interview: "Interview Basics",
};

// Company cards + the details panel shown when one is clicked.
// NOTE: hiring patterns change every year; this is a general guide only.
// practice must be "aptitude", "coding" or "interview".
export const COMPANIES = [
  {
    id: "TCS", mark: "TCS", tagline: "NQT & Ninja",
    name: "TCS",
    exam: "TCS NQT",
    rounds: ["Foundation section: numerical, verbal and reasoning ability", "Advanced section: advanced aptitude and coding", "Technical interview", "Managerial interview", "HR interview"],
    tips: ["Practise time-bound aptitude sets, the test moves fast.", "Be comfortable writing code in one language end to end.", "Revise your final-year project, interviewers ask about it."],
    careersUrl: "https://www.tcs.com/careers",
    practice: "aptitude",
  },
  {
    id: "Infosys", mark: "INFY", tagline: "InfyTQ Pattern",
    name: "Infosys",
    exam: "InfyTQ / Infosys Hiring Test",
    rounds: ["Online test: aptitude, logical reasoning, verbal and pseudo code", "Coding round (for higher roles)", "Technical interview", "HR interview"],
    tips: ["Practise reading pseudo code and predicting its output.", "Brush up on DBMS and OOP basics.", "Prepare clear answers about your strengths and projects."],
    careersUrl: "https://www.infosys.com/careers/",
    practice: "coding",
  },
  {
    id: "Wipro", mark: "WPRO", tagline: "Elite & Turbo",
    name: "Wipro",
    exam: "Wipro Elite NTH",
    rounds: ["Online assessment: aptitude, logical and verbal", "Written communication test (short essay)", "Coding test (2 problems)", "Technical and HR interview"],
    tips: ["Practise writing a short, well-structured essay.", "Solve easy and medium coding problems on arrays and strings.", "Keep answers about yourself short and confident."],
    careersUrl: "https://careers.wipro.com/",
    practice: "aptitude",
  },
  {
    id: "Accenture", mark: "ACN", tagline: "Cognitive + Coding",
    name: "Accenture",
    exam: "Accenture Cognitive + Technical + Coding",
    rounds: ["Cognitive and technical assessment", "Coding assessment", "Communication assessment", "Interview"],
    tips: ["Revise MS Office, networking and cloud basics for the technical section.", "Practise coding questions with a timer.", "Speak clearly in the communication round, pace matters."],
    careersUrl: "https://www.accenture.com/in-en/careers",
    practice: "coding",
  },
  {
    id: "Deloitte", mark: "DEL", tagline: "Case + Aptitude",
    name: "Deloitte",
    exam: "Deloitte NLA",
    rounds: ["Online aptitude test (NLA)", "Group or case discussion", "Technical interview", "HR interview"],
    tips: ["Practise group discussions: listen first, then add a clear point.", "Read basic business news before case rounds.", "Revise core aptitude topics like percentages and ratios."],
    careersUrl: "https://www2.deloitte.com/in/en/careers.html",
    practice: "aptitude",
  },
  {
    id: "Cognizant", mark: "CTS", tagline: "GenC Pattern",
    name: "Cognizant",
    exam: "Cognizant GenC",
    rounds: ["Aptitude: quantitative, logical and English", "Technical / coding assessment", "Technical interview", "HR interview"],
    tips: ["Be ready to explain every skill written on your resume.", "Practise basic SQL queries.", "Prepare a STAR story about teamwork."],
    careersUrl: "https://careers.cognizant.com/",
    practice: "interview",
  },
  {
    id: "Capgemini", mark: "CAP", tagline: "Pseudo Code Test",
    name: "Capgemini",
    exam: "Capgemini Exceller (pseudo code + game based)",
    rounds: ["Pseudo code and English test", "Game-based aptitude test", "Behavioural competency test", "Technical and HR interview"],
    tips: ["Practise tracing loops and recursion in pseudo code.", "Try a few free game-based aptitude puzzles online.", "Answer behavioural questions honestly, they check consistency."],
    careersUrl: "https://www.capgemini.com/in-en/careers/",
    practice: "coding",
  },
  {
    id: "IBM", mark: "IBM", tagline: "Aptitude + Coding",
    name: "IBM",
    exam: "IBM Cognitive Ability + Coding",
    rounds: ["Cognitive ability assessment (game based)", "Coding and English language test", "Technical interview", "HR interview"],
    tips: ["Stay calm in the game-based test, accuracy beats speed.", "Revise OOP, DBMS and operating system basics.", "Research IBM's work in cloud and AI before the interview."],
    careersUrl: "https://www.ibm.com/careers",
    practice: "interview",
  },
];
