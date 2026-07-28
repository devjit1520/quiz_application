const QUIZ_HISTORY_KEY = "quiz-master-history";

export function getQuizHistory() {
  try {
    const savedHistory =
      localStorage.getItem(QUIZ_HISTORY_KEY);

    if (!savedHistory) {
      return [];
    }

    const parsedHistory =
      JSON.parse(savedHistory);

    return Array.isArray(parsedHistory)
      ? parsedHistory
      : [];
  } catch (error) {
    console.error(
      "Unable to read quiz history:",
      error,
    );

    return [];
  }
}

export function saveQuizAttempt(attempt) {
  try {
    const previousHistory =
      getQuizHistory();

    const newAttempt = {
      id: crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random()}`,

      category: attempt.category,
      difficulty: attempt.difficulty,
      score: attempt.score,
      totalQuestions:
        attempt.totalQuestions,
      percentage: attempt.percentage,
      completedAt:
        new Date().toISOString(),
    };

    const updatedHistory = [
      newAttempt,
      ...previousHistory,
    ].slice(0, 10);

    localStorage.setItem(
      QUIZ_HISTORY_KEY,
      JSON.stringify(updatedHistory),
    );

    return updatedHistory;
  } catch (error) {
    console.error(
      "Unable to save quiz attempt:",
      error,
    );

    return [];
  }
}

export function clearQuizHistory() {
  localStorage.removeItem(
    QUIZ_HISTORY_KEY,
  );
}