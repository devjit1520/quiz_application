import {
  questions,
} from "../data/questions";

/* =========================================================
   SAFE HELPERS
========================================================= */

function safeArray(value) {
  return Array.isArray(value)
    ? value
    : [];
}

function safeNumber(
  value,
  fallback = 0
) {
  const parsed =
    Number(value);

  return Number.isFinite(parsed)
    ? parsed
    : fallback;
}

function normalizeText(value) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

function clamp(
  value,
  min,
  max
) {
  return Math.min(
    Math.max(value, min),
    max
  );
}

/* =========================================================
   GET CATEGORY
========================================================= */

export function getAttemptCategory(
  attempt
) {
  return (
    attempt?.category ||
    attempt?.quizCategory ||
    attempt?.selectedCategory ||
    attempt?.quiz?.category ||
    attempt?.settings?.category ||
    "Unknown"
  );
}

/* =========================================================
   GET DIFFICULTY
========================================================= */

export function getAttemptDifficulty(
  attempt
) {
  return (
    attempt?.difficulty ||
    attempt?.selectedDifficulty ||
    attempt?.settings?.difficulty ||
    "Mixed"
  );
}

/* =========================================================
   GET TOTAL QUESTIONS
========================================================= */

export function getAttemptTotalQuestions(
  attempt
) {
  return Math.max(
    0,
    safeNumber(
      attempt?.totalQuestions ??
        attempt?.questionCount ??
        attempt?.questionsCount ??
        attempt?.total ??
        attempt?.questions?.length,
      0
    )
  );
}

/* =========================================================
   GET CORRECT ANSWERS
========================================================= */

export function getAttemptCorrectAnswers(
  attempt
) {
  const directCorrect =
    attempt?.correctAnswers ??
    attempt?.correct ??
    attempt?.correctCount;

  if (
    directCorrect !== undefined
  ) {
    return Math.max(
      0,
      safeNumber(
        directCorrect,
        0
      )
    );
  }

  const answers =
    safeArray(
      attempt?.answers
    );

  if (answers.length) {
    return answers.filter(
      (answer) =>
        answer?.isCorrect ===
          true ||
        answer?.correct ===
          true
    ).length;
  }

  return 0;
}

/* =========================================================
   GET SCORE / ACCURACY
========================================================= */

export function getAttemptAccuracy(
  attempt
) {
  const explicitAccuracy =
    attempt?.accuracy ??
    attempt?.percentage ??
    attempt?.scorePercentage;

  if (
    explicitAccuracy !==
    undefined
  ) {
    return clamp(
      safeNumber(
        explicitAccuracy,
        0
      ),
      0,
      100
    );
  }

  const score =
    attempt?.score;

  if (
    score !== undefined
  ) {
    const numericScore =
      safeNumber(score, 0);

    if (
      numericScore >= 0 &&
      numericScore <= 100 &&
      (
        attempt?.percentage !==
          undefined ||
        attempt?.scoreIsPercentage ===
          true
      )
    ) {
      return numericScore;
    }
  }

  const correct =
    getAttemptCorrectAnswers(
      attempt
    );

  const total =
    getAttemptTotalQuestions(
      attempt
    );

  if (!total) {
    return 0;
  }

  return clamp(
    Math.round(
      (correct / total) *
        100
    ),
    0,
    100
  );
}

/* =========================================================
   GET XP
========================================================= */

export function getAttemptXp(
  attempt
) {
  return Math.max(
    0,
    safeNumber(
      attempt?.xp ??
        attempt?.earnedXp ??
        attempt?.xpEarned ??
        attempt?.rewardXp,
      0
    )
  );
}

/* =========================================================
   GET DATE
========================================================= */

export function getAttemptDate(
  attempt
) {
  return (
    attempt?.completedAt ||
    attempt?.createdAt ||
    attempt?.date ||
    attempt?.timestamp ||
    null
  );
}

/* =========================================================
   GET TIMESTAMP
========================================================= */

export function getAttemptTimestamp(
  attempt
) {
  const date =
    getAttemptDate(
      attempt
    );

  if (!date) {
    return 0;
  }

  const timestamp =
    new Date(
      date
    ).getTime();

  return Number.isFinite(
    timestamp
  )
    ? timestamp
    : 0;
}

/* =========================================================
   NORMALIZE QUIZ ATTEMPT
========================================================= */

export function normalizeQuizAttempt(
  attempt,
  index = 0
) {
  const totalQuestions =
    getAttemptTotalQuestions(
      attempt
    );

  const correctAnswers =
    getAttemptCorrectAnswers(
      attempt
    );

  const accuracy =
    getAttemptAccuracy(
      attempt
    );

  return {
    ...attempt,

    id:
      attempt?.id ||
      `quiz-attempt-${index}-${getAttemptTimestamp(
        attempt
      )}`,

    category:
      getAttemptCategory(
        attempt
      ),

    difficulty:
      getAttemptDifficulty(
        attempt
      ),

    totalQuestions,

    correctAnswers,

    wrongAnswers:
      Math.max(
        0,
        totalQuestions -
          correctAnswers
      ),

    accuracy,

    xp:
      getAttemptXp(
        attempt
      ),

    completedAt:
      getAttemptDate(
        attempt
      ),

    timestamp:
      getAttemptTimestamp(
        attempt
      ),
  };
}

/* =========================================================
   NORMALIZE HISTORY
========================================================= */

export function normalizeQuizHistory(
  history
) {
  return safeArray(history)
    .map(
      (
        attempt,
        index
      ) =>
        normalizeQuizAttempt(
          attempt,
          index
        )
    )
    .sort(
      (a, b) =>
        b.timestamp -
        a.timestamp
    );
}

/* =========================================================
   ALL QUIZ CATEGORIES
========================================================= */

export function getAllCategoryNames() {
  return questions.map(
    (quiz) => quiz.category
  );
}

/* =========================================================
   TOTAL QUIZ QUESTIONS
========================================================= */

export function getTotalLibraryQuestions() {
  return questions.reduce(
    (total, quiz) =>
      total +
      safeArray(
        quiz.questions
      ).length,
    0
  );
}

/* =========================================================
   CATEGORY ATTEMPTS
========================================================= */

export function getCategoryAttempts(
  history,
  category
) {
  const normalizedCategory =
    normalizeText(category);

  return normalizeQuizHistory(
    history
  ).filter(
    (attempt) =>
      normalizeText(
        attempt.category
      ) ===
      normalizedCategory
  );
}

/* =========================================================
   BEST ATTEMPT
========================================================= */

export function getBestAttempt(
  history,
  category
) {
  let attempts =
    normalizeQuizHistory(
      history
    );

  if (category) {
    attempts =
      getCategoryAttempts(
        history,
        category
      );
  }

  if (!attempts.length) {
    return null;
  }

  return [...attempts].sort(
    (a, b) => {
      if (
        b.accuracy !==
        a.accuracy
      ) {
        return (
          b.accuracy -
          a.accuracy
        );
      }

      if (
        b.correctAnswers !==
        a.correctAnswers
      ) {
        return (
          b.correctAnswers -
          a.correctAnswers
        );
      }

      return (
        b.timestamp -
        a.timestamp
      );
    }
  )[0];
}

/* =========================================================
   BEST SCORE
========================================================= */

export function getBestAccuracy(
  history
) {
  const best =
    getBestAttempt(
      history
    );

  return best?.accuracy || 0;
}

/* =========================================================
   AVERAGE ACCURACY
========================================================= */

export function getAverageAccuracy(
  history
) {
  const attempts =
    normalizeQuizHistory(
      history
    );

  if (!attempts.length) {
    return 0;
  }

  const total =
    attempts.reduce(
      (
        sum,
        attempt
      ) =>
        sum +
        attempt.accuracy,
      0
    );

  return Math.round(
    total /
      attempts.length
  );
}

/* =========================================================
   TOTAL XP FROM HISTORY
========================================================= */

export function getHistoryXp(
  history
) {
  return normalizeQuizHistory(
    history
  ).reduce(
    (
      total,
      attempt
    ) =>
      total +
      attempt.xp,
    0
  );
}

/* =========================================================
   TOTAL QUESTIONS ANSWERED
========================================================= */

export function getTotalQuestionsAnswered(
  history
) {
  return normalizeQuizHistory(
    history
  ).reduce(
    (
      total,
      attempt
    ) =>
      total +
      attempt.totalQuestions,
    0
  );
}

/* =========================================================
   TOTAL CORRECT ANSWERS
========================================================= */

export function getTotalCorrectAnswers(
  history
) {
  return normalizeQuizHistory(
    history
  ).reduce(
    (
      total,
      attempt
    ) =>
      total +
      attempt.correctAnswers,
    0
  );
}

/* =========================================================
   COMPLETED CATEGORY COUNT
========================================================= */

export function getCompletedCategoryCount(
  history
) {
  const attempts =
    normalizeQuizHistory(
      history
    );

  const completedCategories =
    new Set(
      attempts
        .map(
          (attempt) =>
            attempt.category
        )
        .filter(Boolean)
    );

  return completedCategories.size;
}

/* =========================================================
   LIBRARY COMPLETION PERCENTAGE
========================================================= */

export function getLibraryCompletion(
  history
) {
  const totalCategories =
    getAllCategoryNames()
      .length;

  if (!totalCategories) {
    return 0;
  }

  const completed =
    getCompletedCategoryCount(
      history
    );

  return Math.round(
    (completed /
      totalCategories) *
      100
  );
}

/* =========================================================
   CATEGORY ANALYTICS
========================================================= */

export function getCategoryAnalytics(
  history
) {
  const normalizedHistory =
    normalizeQuizHistory(
      history
    );

  return questions.map(
    (quiz) => {
      const attempts =
        normalizedHistory.filter(
          (attempt) =>
            normalizeText(
              attempt.category
            ) ===
            normalizeText(
              quiz.category
            )
        );

      const attemptsCount =
        attempts.length;

      const bestAttempt =
        getBestAttempt(
          attempts
        );

      const averageAccuracy =
        attemptsCount
          ? Math.round(
              attempts.reduce(
                (
                  sum,
                  attempt
                ) =>
                  sum +
                  attempt.accuracy,
                0
              ) /
                attemptsCount
            )
          : 0;

      const totalCorrect =
        attempts.reduce(
          (
            sum,
            attempt
          ) =>
            sum +
            attempt.correctAnswers,
          0
        );

      const totalAnswered =
        attempts.reduce(
          (
            sum,
            attempt
          ) =>
            sum +
            attempt.totalQuestions,
          0
        );

      const totalXp =
        attempts.reduce(
          (
            sum,
            attempt
          ) =>
            sum +
            attempt.xp,
          0
        );

      return {
        category:
          quiz.category,

        description:
          quiz.description,

        libraryQuestions:
          safeArray(
            quiz.questions
          ).length,

        attempts:
          attemptsCount,

        completed:
          attemptsCount > 0,

        bestAccuracy:
          bestAttempt
            ?.accuracy || 0,

        averageAccuracy,

        totalCorrect,

        totalAnswered,

        totalXp,

        lastPlayedAt:
          attempts[0]
            ?.completedAt ||
          null,

        lastAttempt:
          attempts[0] ||
          null,

        bestAttempt:
          bestAttempt ||
          null,
      };
    }
  );
}

/* =========================================================
   STRONGEST CATEGORY
========================================================= */

export function getStrongestCategory(
  history
) {
  const playedCategories =
    getCategoryAnalytics(
      history
    ).filter(
      (category) =>
        category.attempts > 0
    );

  if (!playedCategories.length) {
    return null;
  }

  return [
    ...playedCategories,
  ].sort(
    (a, b) => {
      if (
        b.bestAccuracy !==
        a.bestAccuracy
      ) {
        return (
          b.bestAccuracy -
          a.bestAccuracy
        );
      }

      return (
        b.averageAccuracy -
        a.averageAccuracy
      );
    }
  )[0];
}

/* =========================================================
   CATEGORY NEEDING PRACTICE
========================================================= */

export function getWeakestCategory(
  history
) {
  const playedCategories =
    getCategoryAnalytics(
      history
    ).filter(
      (category) =>
        category.attempts > 0
    );

  if (!playedCategories.length) {
    return null;
  }

  return [
    ...playedCategories,
  ].sort(
    (a, b) => {
      if (
        a.averageAccuracy !==
        b.averageAccuracy
      ) {
        return (
          a.averageAccuracy -
          b.averageAccuracy
        );
      }

      return (
        a.bestAccuracy -
        b.bestAccuracy
      );
    }
  )[0];
}

/* =========================================================
   MOST PLAYED CATEGORY
========================================================= */

export function getMostPlayedCategory(
  history
) {
  const playedCategories =
    getCategoryAnalytics(
      history
    ).filter(
      (category) =>
        category.attempts > 0
    );

  if (!playedCategories.length) {
    return null;
  }

  return [
    ...playedCategories,
  ].sort(
    (a, b) =>
      b.attempts -
      a.attempts
  )[0];
}

/* =========================================================
   RECENT ATTEMPTS
========================================================= */

export function getRecentAttempts(
  history,
  limit = 5
) {
  const safeLimit =
    Math.max(
      1,
      safeNumber(
        limit,
        5
      )
    );

  return normalizeQuizHistory(
    history
  ).slice(
    0,
    safeLimit
  );
}

/* =========================================================
   PERFECT QUIZZES
========================================================= */

export function getPerfectQuizCount(
  history
) {
  return normalizeQuizHistory(
    history
  ).filter(
    (attempt) =>
      attempt.accuracy ===
      100
  ).length;
}

/* =========================================================
   HARD QUIZZES COMPLETED
========================================================= */

export function getHardQuizCount(
  history
) {
  return normalizeQuizHistory(
    history
  ).filter(
    (attempt) =>
      normalizeText(
        attempt.difficulty
      ) === "hard"
  ).length;
}

/* =========================================================
   DIFFICULTY ANALYTICS
========================================================= */

export function getDifficultyAnalytics(
  history
) {
  const difficulties = [
    "Easy",
    "Medium",
    "Hard",
    "Mixed",
  ];

  const attempts =
    normalizeQuizHistory(
      history
    );

  return difficulties.map(
    (difficulty) => {
      const matches =
        attempts.filter(
          (attempt) =>
            normalizeText(
              attempt.difficulty
            ) ===
            normalizeText(
              difficulty
            )
        );

      const average =
        matches.length
          ? Math.round(
              matches.reduce(
                (
                  sum,
                  attempt
                ) =>
                  sum +
                  attempt.accuracy,
                0
              ) /
                matches.length
            )
          : 0;

      return {
        difficulty,

        attempts:
          matches.length,

        averageAccuracy:
          average,

        bestAccuracy:
          matches.length
            ? Math.max(
                ...matches.map(
                  (attempt) =>
                    attempt.accuracy
                )
              )
            : 0,
      };
    }
  );
}

/* =========================================================
   COMPLETE PLAYER SUMMARY
========================================================= */

export function getQuizPlayerSummary(
  history
) {
  const attempts =
    normalizeQuizHistory(
      history
    );

  const strongestCategory =
    getStrongestCategory(
      history
    );

  const weakestCategory =
    getWeakestCategory(
      history
    );

  const mostPlayedCategory =
    getMostPlayedCategory(
      history
    );

  return {
    quizzesCompleted:
      attempts.length,

    bestAccuracy:
      getBestAccuracy(
        history
      ),

    averageAccuracy:
      getAverageAccuracy(
        history
      ),

    historyXp:
      getHistoryXp(
        history
      ),

    questionsAnswered:
      getTotalQuestionsAnswered(
        history
      ),

    correctAnswers:
      getTotalCorrectAnswers(
        history
      ),

    perfectQuizzes:
      getPerfectQuizCount(
        history
      ),

    hardQuizzes:
      getHardQuizCount(
        history
      ),

    completedCategories:
      getCompletedCategoryCount(
        history
      ),

    totalCategories:
      getAllCategoryNames()
        .length,

    libraryCompletion:
      getLibraryCompletion(
        history
      ),

    strongestCategory,

    weakestCategory,

    mostPlayedCategory,

    recentAttempts:
      getRecentAttempts(
        history,
        5
      ),

    categoryAnalytics:
      getCategoryAnalytics(
        history
      ),

    difficultyAnalytics:
      getDifficultyAnalytics(
        history
      ),
  };
}

export default {
  normalizeQuizAttempt,

  normalizeQuizHistory,

  getAllCategoryNames,

  getTotalLibraryQuestions,

  getCategoryAttempts,

  getBestAttempt,

  getBestAccuracy,

  getAverageAccuracy,

  getHistoryXp,

  getTotalQuestionsAnswered,

  getTotalCorrectAnswers,

  getCompletedCategoryCount,

  getLibraryCompletion,

  getCategoryAnalytics,

  getStrongestCategory,

  getWeakestCategory,

  getMostPlayedCategory,

  getRecentAttempts,

  getPerfectQuizCount,

  getHardQuizCount,

  getDifficultyAnalytics,

  getQuizPlayerSummary,
};