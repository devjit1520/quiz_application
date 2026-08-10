/* =========================================================
   QUESTION LEARNING ENGINE

   Provides educational explanations and learning notes
   without requiring every question object to contain them.

   Priority:

   1. Existing question explanation / learningNote
   2. Concept-specific learning rule
   3. Safe generic fallback
========================================================= */

/* =========================================================
   SAFE TEXT
========================================================= */

function safeText(value) {
  return String(
    value ?? "",
  ).trim();
}

/* =========================================================
   NORMALIZE
========================================================= */

function normalize(value) {
  return safeText(value)
    .toLowerCase()
    .replace(/\s+/g, " ");
}

/* =========================================================
   CREATE SEARCH TEXT
========================================================= */

function createSearchText({
  question,
  correctAnswer,
}) {
  return normalize(
    `${question} ${correctAnswer}`,
  );
}

/* =========================================================
   LEARNING RULES
========================================================= */

const learningRules = [
  /* =======================================================
     JAVASCRIPT CORE
  ======================================================= */

  {
    concept:
      "JavaScript typeof",

    matches:
      ({ text }) =>
        text.includes(
          "typeof null",
        ),

    explanation:
      'In JavaScript, `typeof null` returns `"object"`. This is a long-standing historical behavior of the language even though `null` represents the intentional absence of a value.',

    learningNote:
      'Remember this common JavaScript interview edge case: `typeof null === "object"`.',
  },

  {
    concept:
      "Strict Equality",

    matches:
      ({ text }) =>
        text.includes("===") ||
        text.includes(
          "strict equality",
        ),

    explanation:
      "The strict equality operator (`===`) compares values without performing automatic type conversion.",

    learningNote:
      "Prefer strict equality in most application code because it avoids unexpected coercion.",
  },

  {
    concept:
      "Loose Equality",

    matches:
      ({ text }) =>
        text.includes("==") &&
        !text.includes("==="),

    explanation:
      "The loose equality operator (`==`) may convert the operands to compatible types before comparing them.",

    learningNote:
      "Understand type coercion, but normally prefer `===` when writing predictable JavaScript.",
  },

  {
    concept:
      "Array map()",

    matches:
      ({ text }) =>
        text.includes("map(") ||
        text.includes(
          "array map",
        ),

    explanation:
      "`map()` creates a new array by transforming every element of the original array using a callback function.",

    learningNote:
      "Use `map()` when you want one transformed result for every source item. It is especially common when rendering React lists.",
  },

  {
    concept:
      "Array filter()",

    matches:
      ({ text }) =>
        text.includes(
          "filter(",
        ) ||
        text.includes(
          "array filter",
        ),

    explanation:
      "`filter()` creates a new array containing only the elements whose callback condition returns a truthy value.",

    learningNote:
      "Think of `filter()` as selecting a subset without modifying the original array.",
  },

  {
    concept:
      "Array reduce()",

    matches:
      ({ text }) =>
        text.includes(
          "reduce(",
        ) ||
        text.includes(
          "array reduce",
        ),

    explanation:
      "`reduce()` processes an array and accumulates its elements into a single resulting value.",

    learningNote:
      "Common uses include totals, counts, grouped data, statistics, and converting arrays into objects.",
  },

  {
    concept:
      "Array find()",

    matches:
      ({ text }) =>
        text.includes(
          "find(",
        ),

    explanation:
      "`find()` returns the first array element that satisfies the provided callback condition.",

    learningNote:
      "Use `find()` when you need one matching item rather than an array of matches.",
  },

  {
    concept:
      "const",

    matches:
      ({
        text,
        answer,
      }) =>
        answer === "const" ||
        text.includes(
          "const keyword",
        ),

    explanation:
      "`const` creates a block-scoped binding that cannot be reassigned after initialization.",

    learningNote:
      "Objects and arrays declared with `const` can still have their contents changed; the variable binding itself cannot be reassigned.",
  },

  {
    concept:
      "let",

    matches:
      ({
        text,
        answer,
      }) =>
        answer === "let" ||
        text.includes(
          "let keyword",
        ),

    explanation:
      "`let` creates a block-scoped variable whose value can be reassigned.",

    learningNote:
      "Use `let` when reassignment is genuinely required and `const` otherwise.",
  },

  {
    concept:
      "Block Scope",

    matches:
      ({ text }) =>
        text.includes(
          "block scope",
        ) ||
        text.includes(
          "block-scoped",
        ),

    explanation:
      "`let` and `const` are block-scoped, meaning their bindings are limited to the block in which they are declared.",

    learningNote:
      "Blocks include structures such as `if`, `for`, and standalone `{}` blocks.",
  },

  {
    concept:
      "Template Literals",

    matches:
      ({ text }) =>
        text.includes(
          "template literal",
        ) ||
        text.includes("${"),

    explanation:
      "Template literals use backticks and support embedded JavaScript expressions with `${...}`.",

    learningNote:
      "They are useful for readable string interpolation and multi-line strings.",
  },

  /* =======================================================
     ES6+
  ======================================================= */

  {
    concept:
      "Destructuring",

    matches:
      ({ text }) =>
        text.includes(
          "destructur",
        ),

    explanation:
      "Destructuring extracts values from arrays or properties from objects into individual variables using concise syntax.",

    learningNote:
      "Destructuring is heavily used in React props, hooks, API data, and function parameters.",
  },

  {
    concept:
      "Spread Syntax",

    matches:
      ({ text }) =>
        text.includes(
          "spread",
        ),

    explanation:
      "Spread syntax (`...`) expands iterable values or object properties into another array, object, or function call.",

    learningNote:
      "In React, spread syntax is frequently used for immutable array and object updates.",
  },

  {
    concept:
      "Rest Syntax",

    matches:
      ({ text }) =>
        text.includes(
          "rest parameter",
        ) ||
        text.includes(
          "rest syntax",
        ),

    explanation:
      "Rest syntax (`...`) collects multiple remaining values into a single array or object binding.",

    learningNote:
      "Spread expands values; rest collects them. They use the same `...` syntax in different contexts.",
  },

  {
    concept:
      "JavaScript Modules",

    matches:
      ({ text }) =>
        text.includes(
          "import",
        ) ||
        text.includes(
          "export",
        ),

    explanation:
      "ES modules allow JavaScript code to expose functionality with `export` and consume it in another module with `import`.",

    learningNote:
      "React applications rely extensively on ES module imports and exports for component organization.",
  },

  /* =======================================================
     ASYNC JAVASCRIPT
  ======================================================= */

  {
    concept:
      "Promises",

    matches:
      ({ text }) =>
        text.includes(
          "promise",
        ) &&
        !text.includes(
          "promise.all",
        ),

    explanation:
      "A Promise represents the eventual completion or failure of an asynchronous operation and its resulting value.",

    learningNote:
      "The three primary Promise states are pending, fulfilled, and rejected.",
  },

  {
    concept:
      "Promise.all()",

    matches:
      ({ text }) =>
        text.includes(
          "promise.all",
        ),

    explanation:
      "`Promise.all()` waits for all supplied promises to fulfill and returns their results together. It rejects if one of them rejects.",

    learningNote:
      "Use it when independent async operations can safely run in parallel.",
  },

  {
    concept:
      "async / await",

    matches:
      ({ text }) =>
        text.includes(
          "async",
        ) &&
        text.includes(
          "await",
        ),

    explanation:
      "`async` and `await` provide a clearer syntax for working with Promises. `await` pauses that async function until the Promise settles.",

    learningNote:
      "An `async` function always returns a Promise.",
  },

  {
    concept:
      "Fetch API",

    matches:
      ({ text }) =>
        text.includes(
          "fetch",
        ),

    explanation:
      "`fetch()` starts an HTTP request and returns a Promise that resolves to a `Response` object.",

    learningNote:
      "Check `response.ok` or the HTTP status because `fetch()` does not automatically reject for every HTTP error response.",
  },

  {
    concept:
      "Error Handling",

    matches:
      ({ text }) =>
        text.includes(
          "try",
        ) &&
        text.includes(
          "catch",
        ),

    explanation:
      "`try...catch` allows JavaScript code to handle exceptions without immediately terminating the surrounding application flow.",

    learningNote:
      "It is especially useful around awaited asynchronous operations that may fail.",
  },

  {
    concept:
      "Event Loop",

    matches:
      ({ text }) =>
        text.includes(
          "event loop",
        ),

    explanation:
      "The JavaScript event loop coordinates execution between the call stack and queued asynchronous callbacks.",

    learningNote:
      "Understanding the event loop helps explain why asynchronous callbacks run after synchronous code.",
  },

  /* =======================================================
     DOM + BROWSER
  ======================================================= */

  {
    concept:
      "querySelector()",

    matches:
      ({ text }) =>
        text.includes(
          "queryselector",
        ),

    explanation:
      "`querySelector()` returns the first DOM element that matches a valid CSS selector.",

    learningNote:
      "Use `querySelectorAll()` when you need all matching elements instead of only the first one.",
  },

  {
    concept:
      "Event Listeners",

    matches:
      ({ text }) =>
        text.includes(
          "addeventlistener",
        ),

    explanation:
      "`addEventListener()` registers a function to run when a specified browser event occurs on an event target.",

    learningNote:
      "It keeps event behavior separate from HTML and supports multiple listeners for the same event.",
  },

  {
    concept:
      "preventDefault()",

    matches:
      ({ text }) =>
        text.includes(
          "preventdefault",
        ),

    explanation:
      "`event.preventDefault()` prevents the browser's default action for an event when that action is cancelable.",

    learningNote:
      "A common example is preventing a form submission from reloading the page.",
  },

  {
    concept:
      "Event target",

    matches:
      ({ text }) =>
        text.includes(
          "event.target",
        ),

    explanation:
      "`event.target` refers to the element that originally triggered the event.",

    learningNote:
      "`event.currentTarget` instead refers to the element whose event listener is currently running.",
  },

  {
    concept:
      "LocalStorage",

    matches:
      ({ text }) =>
        text.includes(
          "localstorage",
        ),

    explanation:
      "LocalStorage stores string data in the browser and persists it across browser sessions for the same origin.",

    learningNote:
      "Use `JSON.stringify()` before storing objects or arrays and `JSON.parse()` when reading them back.",
  },

  {
    concept:
      "SessionStorage",

    matches:
      ({ text }) =>
        text.includes(
          "sessionstorage",
        ),

    explanation:
      "SessionStorage stores string data for the lifetime of the current browser tab or session.",

    learningNote:
      "Unlike LocalStorage, SessionStorage is normally cleared when the tab or browsing session ends.",
  },

  /* =======================================================
     HTML
  ======================================================= */

  {
    concept:
      "Semantic HTML",

    matches:
      ({ text }) =>
        text.includes(
          "semantic",
        ),

    explanation:
      "Semantic HTML uses elements whose names describe the meaning and role of their content, such as `header`, `nav`, `main`, `article`, and `footer`.",

    learningNote:
      "Semantic structure improves accessibility, maintainability, and how content is understood by browsers and search tools.",
  },

  {
    concept:
      "Image Alternative Text",

    matches:
      ({ text }) =>
        text.includes(
          "alt attribute",
        ) ||
        text.includes(
          "alternative text",
        ),

    explanation:
      "The `alt` attribute provides a textual alternative for an image when the image cannot be perceived or loaded.",

    learningNote:
      "Useful alt text should communicate the image's purpose or relevant content rather than simply repeat 'image'.",
  },

  {
    concept:
      "Form Labels",

    matches:
      ({ text }) =>
        text.includes(
          "<label",
        ) ||
        text.includes(
          "label element",
        ),

    explanation:
      "A form `label` provides an accessible name for a form control and can be associated with it using the `for` and `id` attributes.",

    learningNote:
      "Proper labels improve usability and accessibility, especially for keyboard and screen-reader users.",
  },

  {
    concept:
      "HTML Forms",

    matches:
      ({ text }) =>
        text.includes(
          "<form",
        ) ||
        text.includes(
          "form element",
        ),

    explanation:
      "The HTML `form` element groups controls that collect and submit user input.",

    learningNote:
      "Important form concepts include labels, input types, validation, method, action, and submit behavior.",
  },

  /* =======================================================
     CSS
  ======================================================= */

  {
    concept:
      "Flexbox",

    matches:
      ({ text }) =>
        text.includes(
          "flexbox",
        ) ||
        text.includes(
          "display: flex",
        ),

    explanation:
      "Flexbox is a one-dimensional CSS layout system designed for arranging and aligning items along a main axis and cross axis.",

    learningNote:
      "Remember the roles of `justify-content`, `align-items`, `flex-direction`, `gap`, and flex item sizing.",
  },

  {
    concept:
      "CSS Grid",

    matches:
      ({ text }) =>
        text.includes(
          "css grid",
        ) ||
        text.includes(
          "display: grid",
        ),

    explanation:
      "CSS Grid is a two-dimensional layout system for arranging content across rows and columns.",

    learningNote:
      "Grid is especially useful for page layouts and card systems where both rows and columns matter.",
  },

  {
    concept:
      "Box Model",

    matches:
      ({ text }) =>
        text.includes(
          "box model",
        ),

    explanation:
      "The CSS box model consists of the content area, padding, border, and margin surrounding an element.",

    learningNote:
      "`box-sizing: border-box` makes declared width and height include padding and borders.",
  },

  {
    concept:
      "Media Queries",

    matches:
      ({ text }) =>
        text.includes(
          "media quer",
        ),

    explanation:
      "CSS media queries conditionally apply styles according to characteristics such as viewport width.",

    learningNote:
      "They are a core tool for responsive design alongside flexible layouts and fluid sizing.",
  },

  {
    concept:
      "z-index",

    matches:
      ({ text }) =>
        text.includes(
          "z-index",
        ),

    explanation:
      "`z-index` influences the stacking order of positioned elements within relevant stacking contexts.",

    learningNote:
      "A very large `z-index` does not necessarily escape its parent's stacking context.",
  },

  /* =======================================================
     REACT
  ======================================================= */

  {
    concept:
      "JSX",

    matches:
      ({ text }) =>
        text.includes(
          "jsx",
        ),

    explanation:
      "JSX is a JavaScript syntax extension commonly used with React to describe UI structures in a declarative way.",

    learningNote:
      "JSX is transformed into JavaScript before it runs in the browser.",
  },

  {
    concept:
      "React Props",

    matches:
      ({ text }) =>
        text.includes(
          "props",
        ),

    explanation:
      "Props are inputs passed from a parent React component to a child component.",

    learningNote:
      "Treat props as read-only. If data must change, manage that state in the appropriate component and pass updates through callbacks.",
  },

  {
    concept:
      "React State",

    matches:
      ({ text }) =>
        text.includes(
          "state",
        ) &&
        !text.includes(
          "statement",
        ),

    explanation:
      "React state stores data that can change over time and trigger the component to render again when updated.",

    learningNote:
      "Use state for values that affect the UI and need to persist between renders.",
  },

  {
    concept:
      "React Keys",

    matches:
      ({ text }) =>
        text.includes(
          "key prop",
        ) ||
        text.includes(
          "react key",
        ),

    explanation:
      "React keys help identify list items between renders so React can efficiently determine what changed.",

    learningNote:
      "Prefer stable unique IDs rather than array indexes when list items can be added, removed, or reordered.",
  },

  /* =======================================================
     REACT HOOKS
  ======================================================= */

  {
    concept:
      "useState",

    matches:
      ({ text }) =>
        text.includes(
          "usestate",
        ),

    explanation:
      "`useState` adds local state to a React function component and returns the current state value together with a setter function.",

    learningNote:
      "Calling the setter schedules a React update; avoid directly mutating state values.",
  },

  {
    concept:
      "useEffect",

    matches:
      ({ text }) =>
        text.includes(
          "useeffect",
        ),

    explanation:
      "`useEffect` runs side-effect logic after React commits a render, according to its dependency array.",

    learningNote:
      "Common effects include subscriptions, timers, synchronization, and API requests. Return a cleanup function when necessary.",
  },

  {
    concept:
      "useRef",

    matches:
      ({ text }) =>
        text.includes(
          "useref",
        ),

    explanation:
      "`useRef` stores a mutable value that persists across renders without triggering a re-render when its `.current` value changes.",

    learningNote:
      "It is commonly used for DOM references, timers, previous values, and mutable instance-like data.",
  },

  {
    concept:
      "useMemo",

    matches:
      ({ text }) =>
        text.includes(
          "usememo",
        ),

    explanation:
      "`useMemo` caches the result of a calculation until one of its dependencies changes.",

    learningNote:
      "Use memoization when it provides a measurable benefit; do not apply it automatically to every calculation.",
  },

  {
    concept:
      "useCallback",

    matches:
      ({ text }) =>
        text.includes(
          "usecallback",
        ),

    explanation:
      "`useCallback` caches a function reference until its dependencies change.",

    learningNote:
      "It is often useful when passing callbacks to memoized children or when a stable function reference is required by another hook.",
  },

  {
    concept:
      "useContext",

    matches:
      ({ text }) =>
        text.includes(
          "usecontext",
        ),

    explanation:
      "`useContext` reads the current value of a React context from the nearest matching provider.",

    learningNote:
      "Context is useful for shared values such as themes or authenticated users, but not every piece of state needs to be global.",
  },

  /* =======================================================
     TAILWIND
  ======================================================= */

  {
    concept:
      "Tailwind Responsive Modifiers",

    matches:
      ({ text }) =>
        text.includes(
          "md:",
        ) ||
        text.includes(
          "sm:",
        ) ||
        text.includes(
          "lg:",
        ),

    explanation:
      "Tailwind responsive prefixes such as `sm:`, `md:`, and `lg:` apply utilities starting at the corresponding configured breakpoint.",

    learningNote:
      "Tailwind uses a mobile-first responsive approach: write the base mobile style first, then add larger-breakpoint overrides.",
  },

  {
    concept:
      "Tailwind Hover State",

    matches:
      ({ text }) =>
        text.includes(
          "hover:",
        ),

    explanation:
      "Tailwind's `hover:` variant applies the following utility when the element is hovered.",

    learningNote:
      "Variants can be combined with responsive and dark-mode modifiers to build interactive states.",
  },

  {
    concept:
      "Tailwind Dark Mode",

    matches:
      ({ text }) =>
        text.includes(
          "dark:",
        ),

    explanation:
      "The Tailwind `dark:` variant applies utilities when the configured dark-mode condition is active.",

    learningNote:
      "Dark-mode variants let components keep their light and dark styles close together in the same class list.",
  },

  /* =======================================================
     REST API
  ======================================================= */

  {
    concept:
      "HTTP GET",

    matches:
      ({
        text,
        answer,
      }) =>
        answer === "get" ||
        text.includes(
          "http get",
        ),

    explanation:
      "GET is used to retrieve a representation of a resource without requesting a resource-state change.",

    learningNote:
      "Frontend applications commonly use GET for loading lists, profiles, products, dashboards, and detail pages.",
  },

  {
    concept:
      "HTTP POST",

    matches:
      ({
        text,
        answer,
      }) =>
        answer === "post" ||
        text.includes(
          "http post",
        ),

    explanation:
      "POST commonly sends data to a server to create a resource or trigger an operation.",

    learningNote:
      "For JSON APIs, the request often includes a `Content-Type: application/json` header and a JSON request body.",
  },

  {
    concept:
      "HTTP PUT / PATCH",

    matches:
      ({ text }) =>
        text.includes(
          "patch",
        ) ||
        text.includes(
          "http put",
        ),

    explanation:
      "PUT and PATCH are HTTP methods used for resource updates. PUT commonly represents replacement, while PATCH commonly represents a partial modification.",

    learningNote:
      "Exact API semantics depend on the server contract, so always follow the API documentation.",
  },

  {
    concept:
      "HTTP DELETE",

    matches:
      ({
        text,
        answer,
      }) =>
        answer ===
          "delete" ||
        text.includes(
          "http delete",
        ),

    explanation:
      "DELETE requests removal of the targeted resource according to the API's rules.",

    learningNote:
      "A successful DELETE API may return content or may use a status such as 204 with no response body.",
  },

  {
    concept:
      "404 Not Found",

    matches:
      ({ text }) =>
        text.includes("404"),

    explanation:
      "HTTP 404 means the server could not find the requested resource at the addressed location.",

    learningNote:
      "Handle 404 responses as an expected application state rather than treating every missing resource as an unexpected crash.",
  },

  {
    concept:
      "401 Unauthorized",

    matches:
      ({ text }) =>
        text.includes("401"),

    explanation:
      "HTTP 401 indicates that valid authentication credentials are required for the request.",

    learningNote:
      "Despite its name, 401 primarily relates to authentication. HTTP 403 is commonly used when access is understood but forbidden.",
  },

  {
    concept:
      "500 Server Error",

    matches:
      ({ text }) =>
        text.includes("500"),

    explanation:
      "HTTP 500 represents an internal server error where the server failed while processing the request.",

    learningNote:
      "Frontend code should provide a useful error state and avoid exposing raw server internals to users.",
  },

  /* =======================================================
     GIT + GITHUB
  ======================================================= */

  {
    concept:
      "git status",

    matches:
      ({ text }) =>
        text.includes(
          "git status",
        ),

    explanation:
      "`git status` displays the current working tree and staging-area state, including changed, staged, and untracked files.",

    learningNote:
      "Running `git status` frequently is one of the safest habits when working with Git.",
  },

  {
    concept:
      "git add",

    matches:
      ({ text }) =>
        text.includes(
          "git add",
        ),

    explanation:
      "`git add` stages selected file changes for inclusion in the next commit.",

    learningNote:
      "Staging allows you to control exactly which changes belong in a commit.",
  },

  {
    concept:
      "git commit",

    matches:
      ({ text }) =>
        text.includes(
          "git commit",
        ),

    explanation:
      "`git commit` records the currently staged changes as a new commit in the local repository history.",

    learningNote:
      "Write commit messages that describe the purpose of the change rather than vague messages such as 'update'.",
  },

  {
    concept:
      "git push",

    matches:
      ({ text }) =>
        text.includes(
          "git push",
        ),

    explanation:
      "`git push` sends local commits to a configured remote repository.",

    learningNote:
      "A push can be rejected when the remote branch contains commits your local branch does not yet have.",
  },

  {
    concept:
      "git pull",

    matches:
      ({ text }) =>
        text.includes(
          "git pull",
        ),

    explanation:
      "`git pull` fetches remote changes and then integrates them into the current local branch according to the configured strategy.",

    learningNote:
      "Understand whether your workflow uses merge or rebase when integrating remote changes.",
  },

  {
    concept:
      "git clone",

    matches:
      ({ text }) =>
        text.includes(
          "git clone",
        ),

    explanation:
      "`git clone` creates a local copy of an existing Git repository and normally configures its source as the `origin` remote.",

    learningNote:
      "Cloning is different from `git init`, which starts a new repository in an existing directory.",
  },

  {
    concept:
      "Git Branches",

    matches:
      ({ text }) =>
        text.includes(
          "branch",
        ) &&
        text.includes(
          "git",
        ),

    explanation:
      "Git branches provide movable references to commits, allowing separate lines of development.",

    learningNote:
      "Feature branches help isolate work before it is reviewed or integrated into the main branch.",
  },

  /* =======================================================
     FRONTEND INTERVIEW
  ======================================================= */

  {
    concept:
      "Accessibility",

    matches:
      ({ text }) =>
        text.includes(
          "accessibility",
        ) ||
        text.includes(
          "a11y",
        ),

    explanation:
      "Web accessibility means designing and building interfaces that people with different abilities and assistive technologies can use.",

    learningNote:
      "Start with semantic HTML, keyboard support, meaningful labels, sufficient contrast, focus states, and appropriate accessible names.",
  },

  {
    concept:
      "CORS",

    matches:
      ({ text }) =>
        text.includes(
          "cors",
        ),

    explanation:
      "CORS is an HTTP-header-based browser mechanism that controls whether a page may access resources from another origin.",

    learningNote:
      "CORS permission is generally controlled by the server response, not fixed by adding arbitrary headers in frontend JavaScript.",
  },

  {
    concept:
      "Debouncing",

    matches:
      ({ text }) =>
        text.includes(
          "debounc",
        ),

    explanation:
      "Debouncing delays execution until a burst of repeated events has stopped for a specified amount of time.",

    learningNote:
      "It is commonly used for search inputs and expensive handlers that should not run after every keystroke.",
  },

  {
    concept:
      "Throttling",

    matches:
      ({ text }) =>
        text.includes(
          "throttl",
        ),

    explanation:
      "Throttling limits how frequently a function may execute during a stream of repeated events.",

    learningNote:
      "It is commonly useful for scroll, resize, pointer, and high-frequency event handlers.",
  },
];

/* =========================================================
   FIND RULE
========================================================= */

function findLearningRule({
  question,
  correctAnswer,
}) {
  const text =
    createSearchText({
      question,
      correctAnswer,
    });

  const answer =
    normalize(
      correctAnswer,
    );

  return (
    learningRules.find(
      (rule) => {
        try {
          return rule.matches({
            text,
            answer,
            question:
              safeText(
                question,
              ),
            correctAnswer:
              safeText(
                correctAnswer,
              ),
          });
        } catch {
          return false;
        }
      },
    ) || null
  );
}

/* =========================================================
   FALLBACK EXPLANATION
========================================================= */

function createFallbackExplanation({
  correctAnswer,
}) {
  const answer =
    safeText(
      correctAnswer,
    );

  if (!answer) {
    return "Review the concept behind this question and compare the available choices carefully.";
  }

  return `The correct answer is "${answer}". This question checks whether you can identify the concept accurately among similar alternatives.`;
}

/* =========================================================
   FALLBACK LEARNING NOTE
========================================================= */

function createFallbackLearningNote({
  correctAnswer,
}) {
  const answer =
    safeText(
      correctAnswer,
    );

  if (!answer) {
    return "Review the underlying concept, write one small example yourself, and then retry the question.";
  }

  return `Review what "${answer}" means, write one practical example using it, and explain why the other choices do not fit this question.`;
}

/* =========================================================
   GET QUESTION LEARNING DATA
========================================================= */

export function getQuestionLearningData({
  question,
  correctAnswer,

  explanation,
  learningNote,
  concept,
} = {}) {
  const existingExplanation =
    safeText(
      explanation,
    );

  const existingLearningNote =
    safeText(
      learningNote,
    );

  const existingConcept =
    safeText(
      concept,
    );

  const rule =
    findLearningRule({
      question,
      correctAnswer,
    });

  return {
    concept:
      existingConcept ||
      rule?.concept ||
      "Frontend Concept",

    explanation:
      existingExplanation ||
      rule?.explanation ||
      createFallbackExplanation({
        correctAnswer,
      }),

    learningNote:
      existingLearningNote ||
      rule?.learningNote ||
      createFallbackLearningNote({
        correctAnswer,
      }),

    generated:
      !existingExplanation &&
      !existingLearningNote,
  };
}

/* =========================================================
   ENHANCE ONE QUESTION

   You can use this later directly inside questions.js
   or any quiz-preparation utility.
========================================================= */

export function enhanceQuestionLearning(
  question,
) {
  if (
    !question ||
    typeof question !==
      "object"
  ) {
    return question;
  }

  const learning =
    getQuestionLearningData({
      question:
        question.question,

      correctAnswer:
        question.answer,

      explanation:
        question.explanation,

      learningNote:
        question.learningNote,

      concept:
        question.concept,
    });

  return {
    ...question,

    concept:
      learning.concept,

    explanation:
      learning.explanation,

    learningNote:
      learning.learningNote,
  };
}

/* =========================================================
   ENHANCE QUESTION ARRAY
========================================================= */

export function enhanceQuestionList(
  questions,
) {
  if (
    !Array.isArray(
      questions,
    )
  ) {
    return [];
  }

  return questions.map(
    enhanceQuestionLearning,
  );
}

export default getQuestionLearningData;