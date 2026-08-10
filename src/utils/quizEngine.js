import {
  questions,
} from "../data/questions";

/* =========================================================
   DEFAULT QUIZ SETTINGS
========================================================= */

export const DEFAULT_QUIZ_CONFIG = {
  category: "JavaScript",
  difficulty: "Mixed",
  questionCount: 8,
  timer: 25,
  shuffleQuestions: true,
  shuffleOptions: true,
};

/* =========================================================
   DIFFICULTY VALUES
========================================================= */

export const QUIZ_DIFFICULTIES = [
  "Mixed",
  "Easy",
  "Medium",
  "Hard",
];

/* =========================================================
   QUESTION COUNT VALUES
========================================================= */

export const QUIZ_QUESTION_COUNTS = [
  5,
  8,
  10,
  "All",
];

/* =========================================================
   SAFE ARRAY
========================================================= */

function safeArray(value) {
  return Array.isArray(value)
    ? value
    : [];
}

/* =========================================================
   NORMALIZE TEXT
========================================================= */

function normalizeText(value) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

/* =========================================================
   SHUFFLE ARRAY
========================================================= */

export function shuffleArray(
  items = []
) {
  const clonedItems = [
    ...safeArray(items),
  ];

  for (
    let index =
      clonedItems.length - 1;
    index > 0;
    index -= 1
  ) {
    const randomIndex =
      Math.floor(
        Math.random() *
          (index + 1)
      );

    [
      clonedItems[index],
      clonedItems[randomIndex],
    ] = [
      clonedItems[randomIndex],
      clonedItems[index],
    ];
  }

  return clonedItems;
}

/* =========================================================
   GET ALL QUIZZES
========================================================= */

export function getAllQuizzes() {
  return safeArray(questions);
}

/* =========================================================
   GET CATEGORY NAMES
========================================================= */

export function getQuizCategories() {
  return getAllQuizzes().map(
    (quiz) => quiz.category
  );
}

/* =========================================================
   FIND QUIZ
========================================================= */

export function findQuizByCategory(
  category
) {
  const normalizedCategory =
    normalizeText(category);

  if (!normalizedCategory) {
    return null;
  }

  return (
    getAllQuizzes().find(
      (quiz) =>
        normalizeText(
          quiz.category
        ) ===
        normalizedCategory
    ) || null
  );
}

/* =========================================================
   GET QUESTIONS FOR CATEGORY
========================================================= */

export function getCategoryQuestions(
  category
) {
  const quiz =
    findQuizByCategory(
      category
    );

  return safeArray(
    quiz?.questions
  );
}

/* =========================================================
   GET DIFFICULTY QUESTIONS
========================================================= */

export function getQuestionsByDifficulty(
  quizQuestions,
  difficulty = "Mixed"
) {
  const safeQuestions =
    safeArray(quizQuestions);

  if (
    !difficulty ||
    difficulty === "Mixed"
  ) {
    return safeQuestions;
  }

  return safeQuestions.filter(
    (question) =>
      normalizeText(
        question.difficulty
      ) ===
      normalizeText(difficulty)
  );
}

/* =========================================================
   GET AVAILABLE QUESTION COUNT
========================================================= */

export function getAvailableQuestionCount({
  category,
  difficulty = "Mixed",
}) {
  const categoryQuestions =
    getCategoryQuestions(
      category
    );

  const difficultyQuestions =
    getQuestionsByDifficulty(
      categoryQuestions,
      difficulty
    );

  return difficultyQuestions.length;
}

/* =========================================================
   NORMALIZE QUESTION COUNT
========================================================= */

export function normalizeQuestionCount(
  requestedCount,
  availableCount
) {
  const safeAvailableCount =
    Math.max(
      0,
      Number(availableCount) ||
        0
    );

  if (
    requestedCount === "All"
  ) {
    return safeAvailableCount;
  }

  const numericCount =
    Number(requestedCount);

  if (
    !Number.isFinite(
      numericCount
    ) ||
    numericCount <= 0
  ) {
    return Math.min(
      DEFAULT_QUIZ_CONFIG.questionCount,
      safeAvailableCount
    );
  }

  return Math.min(
    Math.floor(numericCount),
    safeAvailableCount
  );
}

/* =========================================================
   NORMALIZE TIMER
========================================================= */

export function normalizeQuizTimer(
  timer
) {
  const numericTimer =
    Number(timer);

  if (
    !Number.isFinite(
      numericTimer
    ) ||
    numericTimer <= 0
  ) {
    return DEFAULT_QUIZ_CONFIG.timer;
  }

  return Math.max(
    5,
    Math.floor(numericTimer)
  );
}

/* =========================================================
   SHUFFLE QUESTION OPTIONS
========================================================= */

export function shuffleQuestionOptions(
  question
) {
  if (!question) {
    return question;
  }

  return {
    ...question,

    options: shuffleArray(
      question.options
    ),
  };
}

/* =========================================================
   PREPARE QUIZ QUESTIONS
========================================================= */

export function prepareQuizQuestions(
  config = {}
) {
  const finalConfig = {
    ...DEFAULT_QUIZ_CONFIG,
    ...config,
  };

  const category =
    finalConfig.category ||
    finalConfig.selectedCategory;

  const difficulty =
    finalConfig.difficulty ||
    finalConfig.selectedDifficulty ||
    "Mixed";

  const requestedCount =
    finalConfig.questionCount ??
    finalConfig.questionsCount ??
    DEFAULT_QUIZ_CONFIG.questionCount;

  /* =======================================================
     CATEGORY QUESTIONS
  ======================================================= */

  let preparedQuestions =
    getCategoryQuestions(
      category
    );

  /* =======================================================
     DIFFICULTY FILTER
  ======================================================= */

  preparedQuestions =
    getQuestionsByDifficulty(
      preparedQuestions,
      difficulty
    );

  /* =======================================================
     QUESTION SHUFFLE
  ======================================================= */

  if (
    finalConfig.shuffleQuestions
  ) {
    preparedQuestions =
      shuffleArray(
        preparedQuestions
      );
  } else {
    preparedQuestions = [
      ...preparedQuestions,
    ];
  }

  /* =======================================================
     QUESTION COUNT
  ======================================================= */

  const finalQuestionCount =
    normalizeQuestionCount(
      requestedCount,
      preparedQuestions.length
    );

  preparedQuestions =
    preparedQuestions.slice(
      0,
      finalQuestionCount
    );

  /* =======================================================
     OPTION SHUFFLE
  ======================================================= */

  if (
    finalConfig.shuffleOptions
  ) {
    preparedQuestions =
      preparedQuestions.map(
        (question) =>
          shuffleQuestionOptions(
            question
          )
      );
  } else {
    preparedQuestions =
      preparedQuestions.map(
        (question) => ({
          ...question,

          options: [
            ...safeArray(
              question.options
            ),
          ],
        })
      );
  }

  return preparedQuestions;
}

/* =========================================================
   VALIDATE QUIZ CONFIG
========================================================= */

export function validateQuizConfig(
  config = {}
) {
  const category =
    config.category ||
    config.selectedCategory;

  const difficulty =
    config.difficulty ||
    config.selectedDifficulty ||
    "Mixed";

  if (!category) {
    return {
      valid: false,

      error:
        "Please select a quiz category.",
    };
  }

  const quiz =
    findQuizByCategory(
      category
    );

  if (!quiz) {
    return {
      valid: false,

      error:
        "The selected quiz category was not found.",
    };
  }

  if (
    !QUIZ_DIFFICULTIES.includes(
      difficulty
    )
  ) {
    return {
      valid: false,

      error:
        "The selected difficulty is invalid.",
    };
  }

  const availableQuestions =
    getAvailableQuestionCount({
      category,
      difficulty,
    });

  if (
    availableQuestions <= 0
  ) {
    return {
      valid: false,

      error:
        "There are no questions available for this difficulty.",
    };
  }

  return {
    valid: true,
    error: null,
    availableQuestions,
  };
}

/* =========================================================
   BUILD QUIZ CONFIG
========================================================= */

export function buildQuizConfig(
  config = {}
) {
  const category =
    config.category ||
    config.selectedCategory ||
    DEFAULT_QUIZ_CONFIG.category;

  const difficulty =
    config.difficulty ||
    config.selectedDifficulty ||
    DEFAULT_QUIZ_CONFIG.difficulty;

  const availableQuestions =
    getAvailableQuestionCount({
      category,
      difficulty,
    });

  const requestedCount =
    config.questionCount ??
    config.questionsCount ??
    DEFAULT_QUIZ_CONFIG.questionCount;

  const questionCount =
    normalizeQuestionCount(
      requestedCount,
      availableQuestions
    );

  return {
    category,

    selectedCategory:
      category,

    difficulty,

    selectedDifficulty:
      difficulty,

    questionCount,

    questionsCount:
      questionCount,

    timer:
      normalizeQuizTimer(
        config.timer ??
          config.timePerQuestion
      ),

    timePerQuestion:
      normalizeQuizTimer(
        config.timePerQuestion ??
          config.timer
      ),

    shuffleQuestions:
      config.shuffleQuestions ??
      true,

    shuffleOptions:
      config.shuffleOptions ??
      true,

    source:
      config.source ||
      "quiz-library",
  };
}

/* =========================================================
   PREPARE COMPLETE QUIZ SESSION
========================================================= */

export function createQuizSession(
  config = {}
) {
  const finalConfig =
    buildQuizConfig(config);

  const validation =
    validateQuizConfig(
      finalConfig
    );

  if (!validation.valid) {
    return {
      success: false,

      error:
        validation.error,

      config:
        finalConfig,

      questions: [],
    };
  }

  const preparedQuestions =
    prepareQuizQuestions(
      finalConfig
    );

  if (
    preparedQuestions.length ===
    0
  ) {
    return {
      success: false,

      error:
        "No questions could be prepared for this quiz.",

      config:
        finalConfig,

      questions: [],
    };
  }

  return {
    success: true,

    error: null,

    config: {
      ...finalConfig,

      questionCount:
        preparedQuestions.length,

      questionsCount:
        preparedQuestions.length,
    },

    questions:
      preparedQuestions,
  };
}

/* =========================================================
   XP CALCULATION
========================================================= */

export function getQuestionXp(
  difficulty = "Mixed"
) {
  const xpTable = {
    Easy: 10,
    Medium: 15,
    Hard: 22,
    Mixed: 18,
  };

  return (
    xpTable[difficulty] ||
    xpTable.Mixed
  );
}

export function calculateQuizXp({
  correctAnswers = 0,
  difficulty = "Mixed",
  accuracy = 0,
}) {
  const safeCorrectAnswers =
    Math.max(
      0,
      Number(correctAnswers) ||
        0
    );

  const safeAccuracy =
    Math.max(
      0,
      Math.min(
        100,
        Number(accuracy) || 0
      )
    );

  const baseXp =
    safeCorrectAnswers *
    getQuestionXp(
      difficulty
    );

  let bonusXp = 0;

  if (
    safeAccuracy === 100
  ) {
    bonusXp += 50;
  } else if (
    safeAccuracy >= 90
  ) {
    bonusXp += 30;
  } else if (
    safeAccuracy >= 75
  ) {
    bonusXp += 15;
  }

  return (
    baseXp +
    bonusXp
  );
}

/* =========================================================
   QUIZ ESTIMATED TIME
========================================================= */

export function getEstimatedQuizTime({
  questionCount = 0,
  timer = 25,
}) {
  const safeQuestionCount =
    Math.max(
      0,
      Number(questionCount) ||
        0
    );

  const safeTimer =
    normalizeQuizTimer(
      timer
    );

  const totalSeconds =
    safeQuestionCount *
    safeTimer;

  return Math.max(
    1,
    Math.ceil(
      totalSeconds / 60
    )
  );
}

/* =========================================================
   EXPORT DEFAULT
========================================================= */

export default {
  DEFAULT_QUIZ_CONFIG,

  QUIZ_DIFFICULTIES,

  QUIZ_QUESTION_COUNTS,

  shuffleArray,

  getAllQuizzes,

  getQuizCategories,

  findQuizByCategory,

  getCategoryQuestions,

  getQuestionsByDifficulty,

  getAvailableQuestionCount,

  normalizeQuestionCount,

  normalizeQuizTimer,

  prepareQuizQuestions,

  validateQuizConfig,

  buildQuizConfig,

  createQuizSession,

  getQuestionXp,

  calculateQuizXp,

  getEstimatedQuizTime,
};