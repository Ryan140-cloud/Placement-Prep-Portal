// The 12 resource cards from legacy/pages/resources.html.
// searchText = the old data-name attribute (what the search box matches).
// topic = the ?topic= key for the detail page. The Mock Tests card has no
// topic: it goes to the Home page's mock tests section instead (same as before).
export const RESOURCES = [
  { id: "quantitative-aptitude", icon: "📊", title: "Quantitative Aptitude", searchText: "Quantitative Aptitude Aptitude", text: "Percentages, profit & loss, time-speed-distance and more, with practice sets.", topic: "quantitative-aptitude" },
  { id: "logical-reasoning", icon: "🧩", title: "Logical Reasoning", searchText: "Logical Reasoning Aptitude", text: "Puzzles, seating arrangements, series and blood relations for reasoning rounds.", topic: "logical-reasoning" },
  { id: "verbal-ability", icon: "🗣️", title: "Verbal Ability", searchText: "Verbal Ability Aptitude English", text: "Grammar, reading comprehension and vocabulary for English proficiency rounds.", topic: "verbal-ability" },
  { id: "coding", icon: "💻", title: "Coding", searchText: "Coding C C++ Java Python JavaScript SQL", text: "Programming basics and problem-solving practice across C, C++, Java, Python and JavaScript.", topic: "coding" },
  { id: "dsa", icon: "🌳", title: "DSA", searchText: "DSA Data Structures Algorithms Arrays Strings Linked List Stack Queue", text: "Arrays, strings, linked lists, stacks, queues, searching and sorting for coding rounds.", topic: "dsa" },
  { id: "oop", icon: "🏗️", title: "OOP", searchText: "OOP Object Oriented Programming", text: "Classes, objects, inheritance, polymorphism and design principles.", topic: "oop" },
  { id: "dbms", icon: "🗄️", title: "DBMS", searchText: "DBMS Database Management SQL", text: "SQL queries, normalization, transactions and database design fundamentals.", topic: "dbms" },
  { id: "operating-systems", icon: "🖥️", title: "Operating Systems", searchText: "Operating Systems OS", text: "Processes, scheduling, memory management and deadlock concepts.", topic: "operating-systems" },
  { id: "computer-networks", icon: "🌐", title: "Computer Networks", searchText: "Computer Networks", text: "OSI model, TCP/IP, routing and common networking interview questions.", topic: "computer-networks" },
  { id: "technical-interviews", icon: "🎤", title: "Technical Interviews", searchText: "Technical Interview Interviews", text: "Common technical interview questions and how to structure your answers.", topic: "technical-interviews" },
  { id: "hr-interviews", icon: "🤝", title: "HR Interviews", searchText: "HR Interview Interviews", text: "Behavioural questions, resume walkthroughs and communication tips.", topic: "hr-interviews" },
  { id: "mock-tests", icon: "📝", title: "Mock Tests", searchText: "Mock Tests Practice", text: "Full-length, placement-style practice tests to simulate the real drive.", to: "/#mock-tests" },
];
