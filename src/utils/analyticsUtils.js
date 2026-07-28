export function getCategoryAnalytics(
  history = [],
  categories = [],
) {
  return categories.map((quiz) => {
    const categoryAttempts =
      history.filter(
        (attempt) =>
          attempt.category ===
          quiz.category,
      );

    const totalAttempts =
      categoryAttempts.length;

    const totalPercentage =
      categoryAttempts.reduce(
        (total, attempt) =>
          total +
          (Number(
            attempt.percentage,
          ) || 0),
        0,
      );

    const averagePercentage =
      totalAttempts > 0
        ? Math.round(
            totalPercentage /
              totalAttempts,
          )
        : 0;

    const bestPercentage =
      totalAttempts > 0
        ? Math.max(
            ...categoryAttempts.map(
              (attempt) =>
                Number(
                  attempt.percentage,
                ) || 0,
            ),
          )
        : 0;

    const totalCorrectAnswers =
      categoryAttempts.reduce(
        (total, attempt) =>
          total +
          (Number(attempt.score) ||
            0),
        0,
      );

    const totalQuestions =
      categoryAttempts.reduce(
        (total, attempt) =>
          total +
          (Number(
            attempt.totalQuestions,
          ) || 0),
        0,
      );

    const answerAccuracy =
      totalQuestions > 0
        ? Math.round(
            (totalCorrectAnswers /
              totalQuestions) *
              100,
          )
        : 0;

    const latestAttempt =
      categoryAttempts[0] || null;

    return {
      category: quiz.category,
      totalAttempts,
      averagePercentage,
      bestPercentage,
      answerAccuracy,
      totalCorrectAnswers,
      totalQuestions,
      latestPercentage:
        Number(
          latestAttempt?.percentage,
        ) || 0,
    };
  });
}

export function getStrongestCategory(
  analytics = [],
) {
  const attemptedCategories =
    analytics.filter(
      (item) =>
        item.totalAttempts > 0,
    );

  if (
    attemptedCategories.length === 0
  ) {
    return null;
  }

  return attemptedCategories.reduce(
    (strongest, current) => {
      if (
        current.averagePercentage >
        strongest.averagePercentage
      ) {
        return current;
      }

      if (
        current.averagePercentage ===
          strongest.averagePercentage &&
        current.totalAttempts >
          strongest.totalAttempts
      ) {
        return current;
      }

      return strongest;
    },
  );
}

export function getWeakestCategory(
  analytics = [],
) {
  const attemptedCategories =
    analytics.filter(
      (item) =>
        item.totalAttempts > 0,
    );

  if (
    attemptedCategories.length === 0
  ) {
    return null;
  }

  return attemptedCategories.reduce(
    (weakest, current) => {
      if (
        current.averagePercentage <
        weakest.averagePercentage
      ) {
        return current;
      }

      return weakest;
    },
  );
}

export function getOverallAccuracy(
  history = [],
) {
  const totalCorrect =
    history.reduce(
      (total, attempt) =>
        total +
        (Number(attempt.score) || 0),
      0,
    );

  const totalQuestions =
    history.reduce(
      (total, attempt) =>
        total +
        (Number(
          attempt.totalQuestions,
        ) || 0),
      0,
    );

  if (totalQuestions === 0) {
    return 0;
  }

  return Math.round(
    (totalCorrect /
      totalQuestions) *
      100,
  );
}

export function getAverageQuizScore(
  history = [],
) {
  if (history.length === 0) {
    return 0;
  }

  const totalPercentage =
    history.reduce(
      (total, attempt) =>
        total +
        (Number(
          attempt.percentage,
        ) || 0),
      0,
    );

  return Math.round(
    totalPercentage /
      history.length,
  );
}