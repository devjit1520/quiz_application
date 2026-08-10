/* =========================================================
   QUIZ QUESTION DATABASE
========================================================= */

export const questions = [
  /* =======================================================
     JAVASCRIPT
  ======================================================= */

  {
    category: "JavaScript",
    description:
      "Test your JavaScript fundamentals, logic, arrays, objects, functions, and modern syntax.",
    questions: [
      {
        id: "javascript-1",
        difficulty: "Easy",
        question:
          "Which keyword is used to declare a block-scoped variable that can be reassigned?",
        options: ["var", "let", "const", "static"],
        answer: "let",
      },
      {
        id: "javascript-2",
        difficulty: "Easy",
        question:
          "Which operator checks both value and data type in JavaScript?",
        options: ["==", "===", "=", "!="],
        answer: "===",
      },
      {
        id: "javascript-3",
        difficulty: "Easy",
        question:
          "Which method adds an item to the end of an array?",
        options: [
          "push()",
          "pop()",
          "shift()",
          "unshift()",
        ],
        answer: "push()",
      },
      {
        id: "javascript-4",
        difficulty: "Easy",
        question:
          "What does typeof null return in JavaScript?",
        options: [
          "null",
          "object",
          "undefined",
          "boolean",
        ],
        answer: "object",
      },
      {
        id: "javascript-5",
        difficulty: "Medium",
        question:
          "Which array method creates a new array by transforming every element?",
        options: [
          "filter()",
          "map()",
          "find()",
          "some()",
        ],
        answer: "map()",
      },
      {
        id: "javascript-6",
        difficulty: "Medium",
        question:
          "Which array method returns only the elements that satisfy a condition?",
        options: [
          "reduce()",
          "filter()",
          "map()",
          "forEach()",
        ],
        answer: "filter()",
      },
      {
        id: "javascript-7",
        difficulty: "Medium",
        question:
          "What is the result of 2 + '2' in JavaScript?",
        options: ["4", "22", "NaN", "undefined"],
        answer: "22",
      },
      {
        id: "javascript-8",
        difficulty: "Hard",
        question:
          "What is a closure in JavaScript?",
        options: [
          "A function bundled with access to its lexical scope",
          "A method that closes the browser",
          "A special type of array",
          "A loop that stops automatically",
        ],
        answer:
          "A function bundled with access to its lexical scope",
      },
      {
        id: "javascript-9",
        difficulty: "Hard",
        question:
          "Which method can convert an object into a JSON string?",
        options: [
          "JSON.parse()",
          "JSON.stringify()",
          "Object.json()",
          "JSON.convert()",
        ],
        answer: "JSON.stringify()",
      },
      {
        id: "javascript-10",
        difficulty: "Hard",
        question:
          "Which JavaScript feature allows a function to remember variables from its outer scope?",
        options: [
          "Hoisting",
          "Closure",
          "Prototype",
          "Destructuring",
        ],
        answer: "Closure",
      },
    ],
  },

  /* =======================================================
     JAVASCRIPT ES6+
  ======================================================= */

  {
    category: "JavaScript ES6+",
    description:
      "Challenge yourself with destructuring, spread syntax, modules, promises, classes, and modern JavaScript.",
    questions: [
      {
        id: "es6-1",
        difficulty: "Easy",
        question:
          "Which syntax is used to create an arrow function?",
        options: [
          "() => {}",
          "() -> {}",
          "function => {}",
          "=> function()",
        ],
        answer: "() => {}",
      },
      {
        id: "es6-2",
        difficulty: "Easy",
        question:
          "Which keyword declares a variable that cannot be reassigned?",
        options: ["let", "var", "const", "static"],
        answer: "const",
      },
      {
        id: "es6-3",
        difficulty: "Easy",
        question:
          "Which syntax is called the spread operator?",
        options: ["...", "::", "=>", "??"],
        answer: "...",
      },
      {
        id: "es6-4",
        difficulty: "Medium",
        question:
          "What does array destructuring allow you to do?",
        options: [
          "Extract array values into variables",
          "Delete an array",
          "Convert arrays into strings",
          "Sort arrays automatically",
        ],
        answer:
          "Extract array values into variables",
      },
      {
        id: "es6-5",
        difficulty: "Medium",
        question:
          "Which keywords are commonly used with JavaScript modules?",
        options: [
          "import and export",
          "include and require",
          "public and private",
          "module and package",
        ],
        answer: "import and export",
      },
      {
        id: "es6-6",
        difficulty: "Medium",
        question:
          "What does the rest parameter collect?",
        options: [
          "Multiple arguments into an array",
          "Only the first argument",
          "Object properties only",
          "Promise results",
        ],
        answer:
          "Multiple arguments into an array",
      },
      {
        id: "es6-7",
        difficulty: "Hard",
        question:
          "Which operator returns the right value only when the left value is null or undefined?",
        options: ["||", "&&", "??", "?."],
        answer: "??",
      },
      {
        id: "es6-8",
        difficulty: "Hard",
        question:
          "What does optional chaining use?",
        options: ["?.", "??", "::", "=>"],
        answer: "?.",
      },
      {
        id: "es6-9",
        difficulty: "Hard",
        question:
          "Which syntax creates a JavaScript class?",
        options: [
          "class User {}",
          "Class User()",
          "new class User",
          "create User {}",
        ],
        answer: "class User {}",
      },
      {
        id: "es6-10",
        difficulty: "Hard",
        question:
          "What is the main benefit of template literals?",
        options: [
          "They support string interpolation and multiline strings",
          "They automatically encrypt text",
          "They create arrays",
          "They replace objects",
        ],
        answer:
          "They support string interpolation and multiline strings",
      },
    ],
  },

  /* =======================================================
     HTML
  ======================================================= */

  {
    category: "HTML",
    description:
      "Test your knowledge of semantic HTML, forms, elements, attributes, accessibility, and page structure.",
    questions: [
      {
        id: "html-1",
        difficulty: "Easy",
        question:
          "What does HTML stand for?",
        options: [
          "Hyper Text Markup Language",
          "High Text Machine Language",
          "Hyper Tool Markup Language",
          "Home Text Markup Language",
        ],
        answer: "Hyper Text Markup Language",
      },
      {
        id: "html-2",
        difficulty: "Easy",
        question:
          "Which element represents the largest heading?",
        options: ["<h1>", "<h6>", "<head>", "<header>"],
        answer: "<h1>",
      },
      {
        id: "html-3",
        difficulty: "Easy",
        question:
          "Which HTML element is used to display an image?",
        options: ["<img>", "<image>", "<picture-only>", "<src>"],
        answer: "<img>",
      },
      {
        id: "html-4",
        difficulty: "Easy",
        question:
          "Which attribute specifies the destination of an anchor link?",
        options: ["href", "src", "link", "target"],
        answer: "href",
      },
      {
        id: "html-5",
        difficulty: "Medium",
        question:
          "Which semantic element represents the main content of a page?",
        options: [
          "<main>",
          "<section>",
          "<content>",
          "<body-main>",
        ],
        answer: "<main>",
      },
      {
        id: "html-6",
        difficulty: "Medium",
        question:
          "Which input type hides entered characters?",
        options: [
          "password",
          "hidden",
          "secure",
          "text-password",
        ],
        answer: "password",
      },
      {
        id: "html-7",
        difficulty: "Medium",
        question:
          "Why is the alt attribute important for images?",
        options: [
          "It improves accessibility and provides alternative text",
          "It increases image resolution",
          "It changes image color",
          "It downloads images faster",
        ],
        answer:
          "It improves accessibility and provides alternative text",
      },
      {
        id: "html-8",
        difficulty: "Hard",
        question:
          "Which element is best suited for self-contained content such as a blog post?",
        options: [
          "<article>",
          "<div>",
          "<span>",
          "<aside-only>",
        ],
        answer: "<article>",
      },
      {
        id: "html-9",
        difficulty: "Hard",
        question:
          "Which attribute connects a label with a form input?",
        options: ["for", "name", "target", "bind"],
        answer: "for",
      },
      {
        id: "html-10",
        difficulty: "Hard",
        question:
          "Which HTML element provides metadata about the document?",
        options: [
          "<meta>",
          "<data>",
          "<metadata>",
          "<info>",
        ],
        answer: "<meta>",
      },
    ],
  },

  /* =======================================================
     CSS
  ======================================================= */

  {
    category: "CSS",
    description:
      "Practice selectors, layouts, Flexbox, Grid, responsive design, transitions, and CSS fundamentals.",
    questions: [
      {
        id: "css-1",
        difficulty: "Easy",
        question:
          "What does CSS stand for?",
        options: [
          "Cascading Style Sheets",
          "Computer Style Sheets",
          "Creative Style System",
          "Colorful Style Sheets",
        ],
        answer: "Cascading Style Sheets",
      },
      {
        id: "css-2",
        difficulty: "Easy",
        question:
          "Which property changes text color?",
        options: [
          "color",
          "font-color",
          "text-color",
          "foreground",
        ],
        answer: "color",
      },
      {
        id: "css-3",
        difficulty: "Easy",
        question:
          "Which selector targets an element by ID?",
        options: ["#id", ".id", "@id", "*id"],
        answer: "#id",
      },
      {
        id: "css-4",
        difficulty: "Medium",
        question:
          "Which property enables Flexbox?",
        options: [
          "display: flex",
          "position: flex",
          "flex: display",
          "layout: flex",
        ],
        answer: "display: flex",
      },
      {
        id: "css-5",
        difficulty: "Medium",
        question:
          "Which Flexbox property controls alignment along the main axis?",
        options: [
          "justify-content",
          "align-items",
          "align-content",
          "flex-wrap",
        ],
        answer: "justify-content",
      },
      {
        id: "css-6",
        difficulty: "Medium",
        question:
          "Which CSS feature is commonly used for responsive breakpoints?",
        options: [
          "Media queries",
          "Animations",
          "Pseudo-elements",
          "CSS counters",
        ],
        answer: "Media queries",
      },
      {
        id: "css-7",
        difficulty: "Medium",
        question:
          "Which property defines columns in CSS Grid?",
        options: [
          "grid-template-columns",
          "grid-columns",
          "column-grid",
          "template-columns",
        ],
        answer: "grid-template-columns",
      },
      {
        id: "css-8",
        difficulty: "Hard",
        question:
          "What does box-sizing: border-box do?",
        options: [
          "Includes padding and border in the specified width and height",
          "Removes all borders",
          "Adds automatic margin",
          "Converts the box to Flexbox",
        ],
        answer:
          "Includes padding and border in the specified width and height",
      },
      {
        id: "css-9",
        difficulty: "Hard",
        question:
          "Which pseudo-class selects an element when the pointer is over it?",
        options: [
          ":hover",
          "::hover",
          ":focus-only",
          ":active-hover",
        ],
        answer: ":hover",
      },
      {
        id: "css-10",
        difficulty: "Hard",
        question:
          "Which CSS function is useful for responsive values between minimum and maximum sizes?",
        options: [
          "clamp()",
          "scale()",
          "range()",
          "responsive()",
        ],
        answer: "clamp()",
      },
    ],
  },

  /* =======================================================
     REACT
  ======================================================= */

  {
    category: "React",
    description:
      "Test components, props, JSX, state, rendering, events, routing concepts, and React fundamentals.",
    questions: [
      {
        id: "react-1",
        difficulty: "Easy",
        question:
          "What is React primarily used for?",
        options: [
          "Building user interfaces",
          "Managing databases",
          "Creating operating systems",
          "Running web servers",
        ],
        answer: "Building user interfaces",
      },
      {
        id: "react-2",
        difficulty: "Easy",
        question:
          "What syntax is commonly used inside React components?",
        options: ["JSX", "SQL", "PHP", "XML only"],
        answer: "JSX",
      },
      {
        id: "react-3",
        difficulty: "Easy",
        question:
          "What are props used for?",
        options: [
          "Passing data between components",
          "Creating databases",
          "Installing packages",
          "Styling only",
        ],
        answer:
          "Passing data between components",
      },
      {
        id: "react-4",
        difficulty: "Medium",
        question:
          "Which hook is commonly used to store component state?",
        options: [
          "useState",
          "useEffect",
          "useRef",
          "useMemo",
        ],
        answer: "useState",
      },
      {
        id: "react-5",
        difficulty: "Medium",
        question:
          "Why are keys important when rendering lists in React?",
        options: [
          "They help React identify changed list items",
          "They encrypt components",
          "They make CSS work",
          "They create routes",
        ],
        answer:
          "They help React identify changed list items",
      },
      {
        id: "react-6",
        difficulty: "Medium",
        question:
          "Which event prop handles a button click in React?",
        options: [
          "onClick",
          "onclick",
          "click",
          "onPressWeb",
        ],
        answer: "onClick",
      },
      {
        id: "react-7",
        difficulty: "Medium",
        question:
          "What causes a React component to re-render?",
        options: [
          "Relevant state or props changing",
          "Opening DevTools",
          "Adding a CSS comment",
          "Refreshing an unrelated browser tab",
        ],
        answer:
          "Relevant state or props changing",
      },
      {
        id: "react-8",
        difficulty: "Hard",
        question:
          "What is lifting state up?",
        options: [
          "Moving shared state to a common parent component",
          "Moving CSS to the top of a file",
          "Increasing state values",
          "Creating more components",
        ],
        answer:
          "Moving shared state to a common parent component",
      },
      {
        id: "react-9",
        difficulty: "Hard",
        question:
          "What is React reconciliation?",
        options: [
          "The process React uses to determine UI updates",
          "A method for API authentication",
          "A CSS optimization",
          "A database operation",
        ],
        answer:
          "The process React uses to determine UI updates",
      },
      {
        id: "react-10",
        difficulty: "Hard",
        question:
          "Which React concept helps avoid passing props through many intermediate components?",
        options: [
          "Context",
          "Fragments",
          "JSX comments",
          "StrictMode",
        ],
        answer: "Context",
      },
    ],
  },

  /* =======================================================
     REACT HOOKS
  ======================================================= */

  {
    category: "React Hooks",
    description:
      "Master useState, useEffect, useRef, useMemo, useCallback, Context, and custom hooks.",
    questions: [
      {
        id: "hooks-1",
        difficulty: "Easy",
        question:
          "Which hook stores local component state?",
        options: [
          "useState",
          "useEffect",
          "useMemo",
          "useContext",
        ],
        answer: "useState",
      },
      {
        id: "hooks-2",
        difficulty: "Easy",
        question:
          "Which hook is designed for side effects?",
        options: [
          "useEffect",
          "useState",
          "useRef",
          "useId",
        ],
        answer: "useEffect",
      },
      {
        id: "hooks-3",
        difficulty: "Easy",
        question:
          "Which hook can hold a mutable value without causing a re-render when changed?",
        options: [
          "useRef",
          "useState",
          "useEffect",
          "useMemo",
        ],
        answer: "useRef",
      },
      {
        id: "hooks-4",
        difficulty: "Medium",
        question:
          "What does an empty dependency array in useEffect usually mean?",
        options: [
          "Run after the initial mount",
          "Run after every render",
          "Never run",
          "Run only on button clicks",
        ],
        answer:
          "Run after the initial mount",
      },
      {
        id: "hooks-5",
        difficulty: "Medium",
        question:
          "Which hook accesses a React Context value?",
        options: [
          "useContext",
          "useState",
          "useReducerOnly",
          "useRouter",
        ],
        answer: "useContext",
      },
      {
        id: "hooks-6",
        difficulty: "Medium",
        question:
          "Which hook memoizes a calculated value?",
        options: [
          "useMemo",
          "useCallback",
          "useEffect",
          "useRef",
        ],
        answer: "useMemo",
      },
      {
        id: "hooks-7",
        difficulty: "Hard",
        question:
          "What does useCallback memoize?",
        options: [
          "A function reference",
          "A CSS class",
          "A JSX element only",
          "A DOM node automatically",
        ],
        answer: "A function reference",
      },
      {
        id: "hooks-8",
        difficulty: "Hard",
        question:
          "When is useReducer often useful?",
        options: [
          "When state logic is complex or involves multiple related transitions",
          "Only when creating routes",
          "Only when fetching images",
          "When writing CSS",
        ],
        answer:
          "When state logic is complex or involves multiple related transitions",
      },
      {
        id: "hooks-9",
        difficulty: "Hard",
        question:
          "What is a custom hook?",
        options: [
          "A reusable function that uses React hooks",
          "A React component that must return HTML",
          "A browser API",
          "A CSS utility",
        ],
        answer:
          "A reusable function that uses React hooks",
      },
      {
        id: "hooks-10",
        difficulty: "Hard",
        question:
          "What naming convention should a custom React hook follow?",
        options: [
          "Start with use",
          "Start with hook",
          "End with Hook only",
          "Start with react",
        ],
        answer: "Start with use",
      },
    ],
  },

  /* =======================================================
     TAILWIND CSS
  ======================================================= */

  {
    category: "Tailwind CSS",
    description:
      "Test utility classes, responsive modifiers, layouts, spacing, typography, dark mode, and Tailwind concepts.",
    questions: [
      {
        id: "tailwind-1",
        difficulty: "Easy",
        question:
          "What type of CSS framework is Tailwind CSS?",
        options: [
          "Utility-first",
          "Component-only",
          "Database-first",
          "Backend-first",
        ],
        answer: "Utility-first",
      },
      {
        id: "tailwind-2",
        difficulty: "Easy",
        question:
          "Which class makes an element display flex?",
        options: [
          "flex",
          "display-flex",
          "d-flex",
          "flexbox",
        ],
        answer: "flex",
      },
      {
        id: "tailwind-3",
        difficulty: "Easy",
        question:
          "Which class adds padding on all sides?",
        options: ["p-4", "m-4", "px-only-4", "space-4"],
        answer: "p-4",
      },
      {
        id: "tailwind-4",
        difficulty: "Medium",
        question:
          "Which modifier commonly targets medium screens?",
        options: ["md:", "medium:", "m:", "@md"],
        answer: "md:",
      },
      {
        id: "tailwind-5",
        difficulty: "Medium",
        question:
          "Which class horizontally centers items in a Flexbox container?",
        options: [
          "justify-center",
          "items-center",
          "text-center",
          "place-left",
        ],
        answer: "justify-center",
      },
      {
        id: "tailwind-6",
        difficulty: "Medium",
        question:
          "Which class vertically aligns flex items to the center on the cross axis?",
        options: [
          "items-center",
          "justify-center",
          "content-middle",
          "align-center",
        ],
        answer: "items-center",
      },
      {
        id: "tailwind-7",
        difficulty: "Hard",
        question:
          "Which prefix can apply a utility in dark mode?",
        options: ["dark:", "theme:", "night:", "mode:"],
        answer: "dark:",
      },
      {
        id: "tailwind-8",
        difficulty: "Hard",
        question:
          "Which syntax represents an arbitrary width value?",
        options: [
          "w-[350px]",
          "w-(350px)",
          "width-350px",
          "w-custom-350",
        ],
        answer: "w-[350px]",
      },
      {
        id: "tailwind-9",
        difficulty: "Hard",
        question:
          "Which utility creates a 3-column grid?",
        options: [
          "grid-cols-3",
          "columns-grid-3",
          "grid-3",
          "cols-3",
        ],
        answer: "grid-cols-3",
      },
      {
        id: "tailwind-10",
        difficulty: "Hard",
        question:
          "Which prefix applies a utility when hovering?",
        options: [
          "hover:",
          "onhover:",
          "mouse:",
          "active-hover:",
        ],
        answer: "hover:",
      },
    ],
  },

  /* =======================================================
     DOM & BROWSER
  ======================================================= */

  {
    category: "DOM & Browser",
    description:
      "Practice DOM selection, events, browser storage, event propagation, and browser APIs.",
    questions: [
      {
        id: "dom-1",
        difficulty: "Easy",
        question:
          "What does DOM stand for?",
        options: [
          "Document Object Model",
          "Data Object Method",
          "Document Order Model",
          "Dynamic Object Manager",
        ],
        answer: "Document Object Model",
      },
      {
        id: "dom-2",
        difficulty: "Easy",
        question:
          "Which method selects an element using a CSS selector?",
        options: [
          "querySelector()",
          "selectCSS()",
          "getSelector()",
          "findElementCSS()",
        ],
        answer: "querySelector()",
      },
      {
        id: "dom-3",
        difficulty: "Easy",
        question:
          "Which method attaches an event listener?",
        options: [
          "addEventListener()",
          "attachEventNow()",
          "listen()",
          "onEventOnly()",
        ],
        answer: "addEventListener()",
      },
      {
        id: "dom-4",
        difficulty: "Medium",
        question:
          "Which property changes the text content of an element?",
        options: [
          "textContent",
          "textValue",
          "innerTextValue",
          "contentOnly",
        ],
        answer: "textContent",
      },
      {
        id: "dom-5",
        difficulty: "Medium",
        question:
          "Which method prevents a form's default submission behavior?",
        options: [
          "preventDefault()",
          "stopForm()",
          "cancelSubmit()",
          "preventSubmitOnly()",
        ],
        answer: "preventDefault()",
      },
      {
        id: "dom-6",
        difficulty: "Medium",
        question:
          "Which browser storage usually persists after the browser is closed?",
        options: [
          "localStorage",
          "sessionStorage",
          "temporaryStorage",
          "runtimeStorage",
        ],
        answer: "localStorage",
      },
      {
        id: "dom-7",
        difficulty: "Hard",
        question:
          "What is event bubbling?",
        options: [
          "An event propagating from a target element up through ancestors",
          "An event creating another browser window",
          "Removing event listeners automatically",
          "Executing events randomly",
        ],
        answer:
          "An event propagating from a target element up through ancestors",
      },
      {
        id: "dom-8",
        difficulty: "Hard",
        question:
          "Which method stops an event from continuing through the propagation chain?",
        options: [
          "stopPropagation()",
          "preventDefault()",
          "stopBrowser()",
          "cancelBubbleEventOnly()",
        ],
        answer: "stopPropagation()",
      },
      {
        id: "dom-9",
        difficulty: "Hard",
        question:
          "Which property represents the browser's current URL information?",
        options: [
          "window.location",
          "window.url",
          "document.address",
          "browser.path",
        ],
        answer: "window.location",
      },
      {
        id: "dom-10",
        difficulty: "Hard",
        question:
          "Which browser API allows code to schedule work before the next repaint?",
        options: [
          "requestAnimationFrame()",
          "setIntervalOnly()",
          "requestPaint()",
          "browserRender()",
        ],
        answer: "requestAnimationFrame()",
      },
    ],
  },

  /* =======================================================
     ASYNC JAVASCRIPT
  ======================================================= */

  {
    category: "Async JavaScript",
    description:
      "Master promises, async/await, Fetch API, event loop concepts, timers, and error handling.",
    questions: [
      {
        id: "async-1",
        difficulty: "Easy",
        question:
          "Which keyword declares an asynchronous function?",
        options: [
          "async",
          "await",
          "promise",
          "defer",
        ],
        answer: "async",
      },
      {
        id: "async-2",
        difficulty: "Easy",
        question:
          "Which keyword waits for a Promise inside an async function?",
        options: [
          "await",
          "wait",
          "async",
          "pause",
        ],
        answer: "await",
      },
      {
        id: "async-3",
        difficulty: "Easy",
        question:
          "Which API is commonly used for HTTP requests in modern JavaScript?",
        options: [
          "fetch()",
          "requestHTTP()",
          "getAPI()",
          "httpCall()",
        ],
        answer: "fetch()",
      },
      {
        id: "async-4",
        difficulty: "Medium",
        question:
          "Which Promise method handles a successful resolved value?",
        options: [
          ".then()",
          ".catch()",
          ".error()",
          ".resolveOnly()",
        ],
        answer: ".then()",
      },
      {
        id: "async-5",
        difficulty: "Medium",
        question:
          "Which Promise method handles rejected promises?",
        options: [
          ".catch()",
          ".then()",
          ".finallyOnly()",
          ".rejectHandler()",
        ],
        answer: ".catch()",
      },
      {
        id: "async-6",
        difficulty: "Medium",
        question:
          "Which block is commonly used with async/await for error handling?",
        options: [
          "try...catch",
          "if...else only",
          "switch",
          "for...of",
        ],
        answer: "try...catch",
      },
      {
        id: "async-7",
        difficulty: "Hard",
        question:
          "What does Promise.all() do?",
        options: [
          "Waits for all supplied promises to fulfill or rejects when one rejects",
          "Runs only the first promise",
          "Cancels every promise",
          "Converts promises into callbacks",
        ],
        answer:
          "Waits for all supplied promises to fulfill or rejects when one rejects",
      },
      {
        id: "async-8",
        difficulty: "Hard",
        question:
          "What is the JavaScript event loop responsible for?",
        options: [
          "Coordinating execution of synchronous code and queued asynchronous tasks",
          "Styling DOM elements",
          "Compiling CSS",
          "Creating databases",
        ],
        answer:
          "Coordinating execution of synchronous code and queued asynchronous tasks",
      },
      {
        id: "async-9",
        difficulty: "Hard",
        question:
          "Which timer executes a callback once after a delay?",
        options: [
          "setTimeout()",
          "setInterval()",
          "requestLoop()",
          "delayEvery()",
        ],
        answer: "setTimeout()",
      },
      {
        id: "async-10",
        difficulty: "Hard",
        question:
          "Which Promise method waits for all promises to settle regardless of success or failure?",
        options: [
          "Promise.allSettled()",
          "Promise.all()",
          "Promise.race()",
          "Promise.resolve()",
        ],
        answer: "Promise.allSettled()",
      },
    ],
  },

  /* =======================================================
     REST API
  ======================================================= */

  {
    category: "REST API",
    description:
      "Test HTTP methods, status codes, JSON, API requests, authentication basics, and frontend API integration.",
    questions: [
      {
        id: "api-1",
        difficulty: "Easy",
        question:
          "Which HTTP method is normally used to retrieve data?",
        options: ["GET", "POST", "DELETE", "PATCH"],
        answer: "GET",
      },
      {
        id: "api-2",
        difficulty: "Easy",
        question:
          "Which HTTP method is commonly used to create a new resource?",
        options: ["POST", "GET", "DELETE", "HEAD"],
        answer: "POST",
      },
      {
        id: "api-3",
        difficulty: "Easy",
        question:
          "Which data format is commonly returned by modern web APIs?",
        options: ["JSON", "PSD", "MP3", "EXE"],
        answer: "JSON",
      },
      {
        id: "api-4",
        difficulty: "Medium",
        question:
          "What does HTTP status code 404 usually mean?",
        options: [
          "Resource not found",
          "Success",
          "Unauthorized",
          "Server created",
        ],
        answer: "Resource not found",
      },
      {
        id: "api-5",
        difficulty: "Medium",
        question:
          "What does HTTP status code 200 generally indicate?",
        options: [
          "Successful request",
          "Authentication failure",
          "Server error",
          "Redirect only",
        ],
        answer: "Successful request",
      },
      {
        id: "api-6",
        difficulty: "Medium",
        question:
          "Which HTTP method commonly replaces or updates an entire resource?",
        options: ["PUT", "GET", "OPTIONS", "TRACE"],
        answer: "PUT",
      },
      {
        id: "api-7",
        difficulty: "Hard",
        question:
          "Which HTTP method is commonly used for a partial resource update?",
        options: ["PATCH", "HEAD", "GET", "CONNECT"],
        answer: "PATCH",
      },
      {
        id: "api-8",
        difficulty: "Hard",
        question:
          "Which header usually describes the media type of a request body?",
        options: [
          "Content-Type",
          "Data-Type",
          "Body-Type",
          "Request-Format",
        ],
        answer: "Content-Type",
      },
      {
        id: "api-9",
        difficulty: "Hard",
        question:
          "Which status code commonly represents an unauthorized request?",
        options: ["401", "201", "301", "500"],
        answer: "401",
      },
      {
        id: "api-10",
        difficulty: "Hard",
        question:
          "What does REST commonly stand for?",
        options: [
          "Representational State Transfer",
          "Remote State Technology",
          "Responsive Server Transfer",
          "Resource Execution System Type",
        ],
        answer:
          "Representational State Transfer",
      },
    ],
  },

  /* =======================================================
     GIT & GITHUB
  ======================================================= */

  {
    category: "Git & GitHub",
    description:
      "Practice Git commands, repositories, commits, branches, merges, GitHub, and collaboration workflows.",
    questions: [
      {
        id: "git-1",
        difficulty: "Easy",
        question:
          "Which command initializes a new Git repository?",
        options: [
          "git init",
          "git start",
          "git new",
          "git create",
        ],
        answer: "git init",
      },
      {
        id: "git-2",
        difficulty: "Easy",
        question:
          "Which command shows the current Git working tree status?",
        options: [
          "git status",
          "git state",
          "git check",
          "git info",
        ],
        answer: "git status",
      },
      {
        id: "git-3",
        difficulty: "Easy",
        question:
          "Which command stages all changed files?",
        options: [
          "git add .",
          "git stage all",
          "git commit .",
          "git push .",
        ],
        answer: "git add .",
      },
      {
        id: "git-4",
        difficulty: "Medium",
        question:
          "Which command creates a commit with a message?",
        options: [
          'git commit -m "message"',
          'git add -m "message"',
          'git save "message"',
          'git push -m "message"',
        ],
        answer: 'git commit -m "message"',
      },
      {
        id: "git-5",
        difficulty: "Medium",
        question:
          "Which command uploads local commits to a remote repository?",
        options: [
          "git push",
          "git pull",
          "git clone",
          "git fetch-only",
        ],
        answer: "git push",
      },
      {
        id: "git-6",
        difficulty: "Medium",
        question:
          "Which command downloads and integrates remote changes?",
        options: [
          "git pull",
          "git push",
          "git init",
          "git log",
        ],
        answer: "git pull",
      },
      {
        id: "git-7",
        difficulty: "Hard",
        question:
          "What is a Git branch?",
        options: [
          "An independent line of development",
          "A deleted repository",
          "A GitHub password",
          "A single CSS file",
        ],
        answer:
          "An independent line of development",
      },
      {
        id: "git-8",
        difficulty: "Hard",
        question:
          "Which command copies a remote repository to your computer?",
        options: [
          "git clone",
          "git copy",
          "git pull-new",
          "git duplicate",
        ],
        answer: "git clone",
      },
      {
        id: "git-9",
        difficulty: "Hard",
        question:
          "What is a pull request primarily used for?",
        options: [
          "Proposing and reviewing code changes before merging",
          "Deleting a repository",
          "Installing Git",
          "Changing operating systems",
        ],
        answer:
          "Proposing and reviewing code changes before merging",
      },
      {
        id: "git-10",
        difficulty: "Hard",
        question:
          "Which Git operation combines changes from another branch?",
        options: [
          "merge",
          "clone",
          "status",
          "init",
        ],
        answer: "merge",
      },
    ],
  },

  /* =======================================================
     FRONTEND INTERVIEW
  ======================================================= */

  {
    category: "Frontend Interview",
    description:
      "Prepare for frontend interviews with practical questions covering JavaScript, React, HTML, CSS, APIs, and browser concepts.",
    questions: [
      {
        id: "frontend-interview-1",
        difficulty: "Easy",
        question:
          "Which three technologies form the traditional foundation of frontend web development?",
        options: [
          "HTML, CSS, JavaScript",
          "Python, Java, C++",
          "SQL, MongoDB, Redis",
          "Docker, Linux, AWS",
        ],
        answer: "HTML, CSS, JavaScript",
      },
      {
        id: "frontend-interview-2",
        difficulty: "Easy",
        question:
          "What is responsive web design?",
        options: [
          "Designing interfaces that adapt to different screen sizes",
          "Making a website respond to emails",
          "Using only fixed pixel widths",
          "Adding animations to every element",
        ],
        answer:
          "Designing interfaces that adapt to different screen sizes",
      },
      {
        id: "frontend-interview-3",
        difficulty: "Medium",
        question:
          "What is the difference between == and === in JavaScript?",
        options: [
          "=== compares value and type while == allows type coercion",
          "There is no difference",
          "== compares type only",
          "=== is only used for arrays",
        ],
        answer:
          "=== compares value and type while == allows type coercion",
      },
      {
        id: "frontend-interview-4",
        difficulty: "Medium",
        question:
          "What is semantic HTML?",
        options: [
          "Using HTML elements that clearly describe their meaning",
          "Using only div elements",
          "Writing CSS inside HTML",
          "Adding JavaScript to every element",
        ],
        answer:
          "Using HTML elements that clearly describe their meaning",
      },
      {
        id: "frontend-interview-5",
        difficulty: "Medium",
        question:
          "What is state in React?",
        options: [
          "Data managed by a component that can affect rendering",
          "A CSS stylesheet",
          "A server-only database",
          "A browser extension",
        ],
        answer:
          "Data managed by a component that can affect rendering",
      },
      {
        id: "frontend-interview-6",
        difficulty: "Medium",
        question:
          "What is event delegation?",
        options: [
          "Handling events on a parent for its descendant elements",
          "Removing all event listeners",
          "Running events on a server",
          "Delegating CSS to JavaScript",
        ],
        answer:
          "Handling events on a parent for its descendant elements",
      },
      {
        id: "frontend-interview-7",
        difficulty: "Hard",
        question:
          "What is memoization?",
        options: [
          "Caching results to avoid unnecessary repeated computation",
          "Saving data only to localStorage",
          "Creating browser bookmarks",
          "Converting components to HTML",
        ],
        answer:
          "Caching results to avoid unnecessary repeated computation",
      },
      {
        id: "frontend-interview-8",
        difficulty: "Hard",
        question:
          "What is CORS?",
        options: [
          "A browser security mechanism controlling cross-origin HTTP requests",
          "A CSS rendering engine",
          "A React state library",
          "A database query language",
        ],
        answer:
          "A browser security mechanism controlling cross-origin HTTP requests",
      },
      {
        id: "frontend-interview-9",
        difficulty: "Hard",
        question:
          "What is code splitting?",
        options: [
          "Loading application code in smaller chunks when needed",
          "Dividing one variable into several variables",
          "Splitting CSS colors",
          "Deleting unused Git branches",
        ],
        answer:
          "Loading application code in smaller chunks when needed",
      },
      {
        id: "frontend-interview-10",
        difficulty: "Hard",
        question:
          "What is lazy loading?",
        options: [
          "Deferring loading of resources until they are needed",
          "Making JavaScript execute more slowly",
          "Loading every resource immediately",
          "Disabling caching",
        ],
        answer:
          "Deferring loading of resources until they are needed",
      },
    ],
  },
];

/* =========================================================
   QUIZ HELPERS
========================================================= */

export const getQuizCategories = () => {
  return questions.map((quiz) => quiz.category);
};

export const getQuizByCategory = (
  category
) => {
  return questions.find(
    (quiz) =>
      quiz.category.toLowerCase() ===
      category?.toLowerCase()
  );
};

export const getAllQuizQuestions =
  () => {
    return questions.flatMap(
      (quiz) => quiz.questions
    );
  };

export const getTotalQuestionCount =
  () => {
    return questions.reduce(
      (total, quiz) =>
        total +
        quiz.questions.length,
      0
    );
  };

export default questions;