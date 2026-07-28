const QUIZ_HISTORY_KEY =
  "quiz-master-history";

const MAX_HISTORY_ITEMS = 100;

/**
 * Safely converts any value to a number.
 */
function toSafeNumber(
  value,
  fallback = 0,
) {
  const numberValue =
    Number(value);

  return Number.isFinite(
    numberValue,
  )
    ? numberValue
    : fallback;
}

/**
 * Creates a simple unique ID for each quiz attempt.
 */
function createAttemptId() {
  const randomPart =
    Math.random()
      .toString(36)
      .slice(2, 10);

  return `attempt-${Date.now()}-${randomPart}`;
}

/**
 * Normalizes a quiz attempt so every saved record
 * has the same reliable structure.
 */
function normalizeQuizAttempt(
  attempt,
) {
  const score = Math.max(
    0,
    toSafeNumber(
      attempt?.score,
      0,
    ),
  );

  const totalQuestions =
    Math.max(
      0,
      toSafeNumber(
        attempt?.totalQuestions,
        0,
      ),
    );

  const calculatedPercentage =
    totalQuestions > 0
      ? Math.round(
          (score /
            totalQuestions) *
            100,
        )
      : 0;

  const percentage =
    Math.min(
      100,
      Math.max(
        0,
        toSafeNumber(
          attempt?.percentage,
          calculatedPercentage,
        ),
      ),
    );

  return {
    id:
      attempt?.id ||
      createAttemptId(),

    category:
      String(
        attempt?.category ||
          "General",
      ),

    difficulty:
      String(
        attempt?.difficulty ||
          "Mixed",
      ),

    score,

    totalQuestions,

    percentage,

    mode:
      attempt?.mode ===
      "daily"
        ? "daily"
        : "normal",

    completedAt:
      attempt?.completedAt ||
      new Date().toISOString(),
  };
}

/**
 * Returns quiz history from localStorage.
 *
 * The newest attempt is always returned first.
 */
export function getQuizHistory() {
  try {
    const savedHistory =
      localStorage.getItem(
        QUIZ_HISTORY_KEY,
      );

    if (!savedHistory) {
      return [];
    }

    const parsedHistory =
      JSON.parse(
        savedHistory,
      );

    if (
      !Array.isArray(
        parsedHistory,
      )
    ) {
      return [];
    }

    return parsedHistory
      .map(
        normalizeQuizAttempt,
      )
      .sort(
        (first, second) => {
          const firstDate =
            new Date(
              first.completedAt,
            ).getTime();

          const secondDate =
            new Date(
              second.completedAt,
            ).getTime();

          return (
            secondDate -
            firstDate
          );
        },
      );
  } catch (error) {
    console.error(
      "Unable to read quiz history:",
      error,
    );

    return [];
  }
}

/**
 * Saves the complete history array.
 */
export function saveQuizHistory(
  history,
) {
  if (
    !Array.isArray(history)
  ) {
    console.error(
      "Quiz history must be an array.",
    );

    return [];
  }

  const safeHistory =
    history
      .map(
        normalizeQuizAttempt,
      )
      .slice(
        0,
        MAX_HISTORY_ITEMS,
      );

  try {
    localStorage.setItem(
      QUIZ_HISTORY_KEY,
      JSON.stringify(
        safeHistory,
      ),
    );
  } catch (error) {
    console.error(
      "Unable to save quiz history:",
      error,
    );
  }

  return safeHistory;
}

/**
 * Saves one completed quiz attempt.
 *
 * Example:
 *
 * saveQuizAttempt({
 *   category: "React",
 *   difficulty: "Medium",
 *   score: 8,
 *   totalQuestions: 10,
 *   percentage: 80,
 *   mode: "normal",
 * });
 */
export function saveQuizAttempt(
  attempt,
) {
  const normalizedAttempt =
    normalizeQuizAttempt(
      attempt,
    );

  const currentHistory =
    getQuizHistory();

  const updatedHistory = [
    normalizedAttempt,
    ...currentHistory,
  ].slice(
    0,
    MAX_HISTORY_ITEMS,
  );

  saveQuizHistory(
    updatedHistory,
  );

  return normalizedAttempt;
}

/**
 * Returns one attempt by ID.
 */
export function getQuizAttemptById(
  attemptId,
) {
  if (!attemptId) {
    return null;
  }

  return (
    getQuizHistory().find(
      (attempt) =>
        attempt.id ===
        attemptId,
    ) || null
  );
}

/**
 * Removes one quiz attempt.
 */
export function deleteQuizAttempt(
  attemptId,
) {
  if (!attemptId) {
    return getQuizHistory();
  }

  const updatedHistory =
    getQuizHistory().filter(
      (attempt) =>
        attempt.id !==
        attemptId,
    );

  saveQuizHistory(
    updatedHistory,
  );

  return updatedHistory;
}

/**
 * Removes every saved quiz attempt.
 */
export function clearQuizHistory() {
  try {
    localStorage.removeItem(
      QUIZ_HISTORY_KEY,
    );
  } catch (error) {
    console.error(
      "Unable to clear quiz history:",
      error,
    );
  }

  return [];
}

/**
 * Returns attempts from one category.
 */
export function getQuizHistoryByCategory(
  category,
) {
  const normalizedCategory =
    String(
      category || "",
    ).toLowerCase();

  if (!normalizedCategory) {
    return [];
  }

  return getQuizHistory().filter(
    (attempt) =>
      attempt.category
        .toLowerCase() ===
      normalizedCategory,
  );
}

/**
 * Returns the latest quiz attempt.
 */
export function getLatestQuizAttempt() {
  return (
    getQuizHistory()[0] ||
    null
  );
}

/**
 * Returns overall history statistics.
 */
export function getQuizHistoryStats() {
  const history =
    getQuizHistory();

  if (
    history.length === 0
  ) {
    return {
      totalAttempts: 0,
      totalCorrectAnswers: 0,
      totalQuestions: 0,
      averagePercentage: 0,
      bestPercentage: 0,
      dailyChallenges: 0,
      normalQuizzes: 0,
    };
  }

  const totalCorrectAnswers =
    history.reduce(
      (total, attempt) =>
        total +
        attempt.score,
      0,
    );

  const totalQuestions =
    history.reduce(
      (total, attempt) =>
        total +
        attempt.totalQuestions,
      0,
    );

  const totalPercentage =
    history.reduce(
      (total, attempt) =>
        total +
        attempt.percentage,
      0,
    );

  const averagePercentage =
    Math.round(
      totalPercentage /
        history.length,
    );

  const bestPercentage =
    Math.max(
      ...history.map(
        (attempt) =>
          attempt.percentage,
      ),
    );

  const dailyChallenges =
    history.filter(
      (attempt) =>
        attempt.mode ===
        "daily",
    ).length;

  const normalQuizzes =
    history.filter(
      (attempt) =>
        attempt.mode ===
        "normal",
    ).length;

  return {
    totalAttempts:
      history.length,

    totalCorrectAnswers,

    totalQuestions,

    averagePercentage,

    bestPercentage,

    dailyChallenges,

    normalQuizzes,
  };
}


export {
  QUIZ_HISTORY_KEY,
};