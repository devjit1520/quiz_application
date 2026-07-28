export const questions = [
  {
    category: "JavaScript",

    description:
      "Test your JavaScript fundamentals, functions, arrays, objects and modern ES6 concepts.",

    questions: [
      {
        id: "javascript-1",

        difficulty: "Easy",

        question:
          "Which keyword can be used to declare a block-scoped variable?",

        options: [
          "let",
          "define",
          "variable",
          "static",
        ],

        answer: "let",
      },

      {
        id: "javascript-2",

        difficulty: "Easy",

        question:
          "Which method converts a JSON string into a JavaScript object?",

        options: [
          "JSON.parse()",
          "JSON.stringify()",
          "JSON.convert()",
          "JSON.object()",
        ],

        answer: "JSON.parse()",
      },

      {
        id: "javascript-3",

        difficulty: "Easy",

        question:
          "Which operator checks both value and data type?",

        options: [
          "===",
          "==",
          "=",
          "!=",
        ],

        answer: "===",
      },

      {
        id: "javascript-4",

        difficulty: "Medium",

        question:
          "What does the Array.map() method return?",

        options: [
          "A new array",
          "The original array",
          "A Boolean value",
          "A single object",
        ],

        answer: "A new array",
      },

      {
        id: "javascript-5",

        difficulty: "Medium",

        question:
          "What is the purpose of the spread operator in JavaScript?",

        options: [
          "Expand iterable values",
          "Create a loop",
          "Stop a function",
          "Convert values to strings",
        ],

        answer: "Expand iterable values",
      },

      {
        id: "javascript-6",

        difficulty: "Medium",

        question:
          "Which method adds an item to the end of an array?",

        options: [
          "push()",
          "pop()",
          "shift()",
          "slice()",
        ],

        answer: "push()",
      },

      {
        id: "javascript-7",

        difficulty: "Hard",

        question:
          "What is a closure in JavaScript?",

        options: [
          "A function that remembers its outer scope",
          "A method that closes the browser",
          "A function without parameters",
          "A loop that never ends",
        ],

        answer:
          "A function that remembers its outer scope",
      },

      {
        id: "javascript-8",

        difficulty: "Hard",

        question:
          "Which queue handles resolved Promise callbacks?",

        options: [
          "Microtask queue",
          "Render queue",
          "Animation queue",
          "Style queue",
        ],

        answer: "Microtask queue",
      },

      {
        id: "javascript-9",

        difficulty: "Hard",

        question:
          "What does Object.freeze() do?",

        options: [
          "Prevents changes to an object",
          "Deletes an object",
          "Copies an object",
          "Converts an object into JSON",
        ],

        answer:
          "Prevents changes to an object",
      },
    ],
  },

  {
    category: "React",

    description:
      "Challenge your knowledge of components, JSX, props, state and React hooks.",

    questions: [
      {
        id: "react-1",

        difficulty: "Easy",

        question:
          "Which hook is used to manage local component state?",

        options: [
          "useState",
          "useEffect",
          "useRef",
          "useMemo",
        ],

        answer: "useState",
      },

      {
        id: "react-2",

        difficulty: "Easy",

        question:
          "What syntax is commonly used to describe React UI elements?",

        options: [
          "JSX",
          "SQL",
          "XML only",
          "Markdown",
        ],

        answer: "JSX",
      },

      {
        id: "react-3",

        difficulty: "Easy",

        question:
          "Which prop helps React identify list elements?",

        options: [
          "key",
          "id",
          "indexName",
          "list",
        ],

        answer: "key",
      },

      {
        id: "react-4",

        difficulty: "Medium",

        question:
          "Which hook is commonly used for side effects?",

        options: [
          "useEffect",
          "useState",
          "useId",
          "useContext",
        ],

        answer: "useEffect",
      },

      {
        id: "react-5",

        difficulty: "Medium",

        question:
          "How are values normally passed from a parent component to a child?",

        options: [
          "Props",
          "Reducers",
          "Events only",
          "CSS variables",
        ],

        answer: "Props",
      },

      {
        id: "react-6",

        difficulty: "Medium",

        question:
          "What is React Context mainly used for?",

        options: [
          "Sharing data across components",
          "Creating CSS",
          "Sending HTTP requests",
          "Building database tables",
        ],

        answer:
          "Sharing data across components",
      },

      {
        id: "react-7",

        difficulty: "Hard",

        question:
          "What is the primary purpose of useMemo()?",

        options: [
          "Memoize a calculated value",
          "Change the browser URL",
          "Create component state",
          "Run every effect twice",
        ],

        answer:
          "Memoize a calculated value",
      },

      {
        id: "react-8",

        difficulty: "Hard",

        question:
          "Why should React state usually not be mutated directly?",

        options: [
          "React may not detect the update correctly",
          "It always deletes the component",
          "It disables JSX",
          "It stops JavaScript execution",
        ],

        answer:
          "React may not detect the update correctly",
      },

      {
        id: "react-9",

        difficulty: "Hard",

        question:
          "What does React reconciliation compare?",

        options: [
          "Previous and next element trees",
          "CSS files only",
          "API responses only",
          "Browser cookies",
        ],

        answer:
          "Previous and next element trees",
      },
    ],
  },

  {
    category: "HTML",

    description:
      "Review semantic HTML, page structure, forms, accessibility and common elements.",

    questions: [
      {
        id: "html-1",

        difficulty: "Easy",

        question:
          "What does HTML stand for?",

        options: [
          "HyperText Markup Language",
          "HighText Machine Language",
          "Hyper Transfer Machine Language",
          "Home Tool Markup Language",
        ],

        answer:
          "HyperText Markup Language",
      },

      {
        id: "html-2",

        difficulty: "Easy",

        question:
          "Which element creates a hyperlink?",

        options: [
          "<a>",
          "<link>",
          "<href>",
          "<url>",
        ],

        answer: "<a>",
      },

      {
        id: "html-3",

        difficulty: "Easy",

        question:
          "Which element displays an image?",

        options: [
          "<img>",
          "<image>",
          "<picture-only>",
          "<src>",
        ],

        answer: "<img>",
      },

      {
        id: "html-4",

        difficulty: "Medium",

        question:
          "Which semantic element represents primary page navigation?",

        options: [
          "<nav>",
          "<main>",
          "<aside>",
          "<section>",
        ],

        answer: "<nav>",
      },

      {
        id: "html-5",

        difficulty: "Medium",

        question:
          "Which attribute connects a label to a form input?",

        options: [
          "for",
          "name",
          "value",
          "action",
        ],

        answer: "for",
      },

      {
        id: "html-6",

        difficulty: "Medium",

        question:
          "Which input type is designed for email addresses?",

        options: [
          "email",
          "mail",
          "text-email",
          "address",
        ],

        answer: "email",
      },

      {
        id: "html-7",

        difficulty: "Hard",

        question:
          "What is the purpose of the aria-label attribute?",

        options: [
          "Provide an accessible element name",
          "Load an external stylesheet",
          "Apply an animation",
          "Submit a form automatically",
        ],

        answer:
          "Provide an accessible element name",
      },

      {
        id: "html-8",

        difficulty: "Hard",

        question:
          "Which element should contain the dominant content of a document?",

        options: [
          "<main>",
          "<aside>",
          "<footer>",
          "<nav>",
        ],

        answer: "<main>",
      },

      {
        id: "html-9",

        difficulty: "Hard",

        question:
          "What does the defer attribute do on a script element?",

        options: [
          "Runs the script after HTML parsing",
          "Stops the script permanently",
          "Runs before the HTML loads",
          "Converts the script to CSS",
        ],

        answer:
          "Runs the script after HTML parsing",
      },
    ],
  },
];