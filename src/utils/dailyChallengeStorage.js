const DAILY_CHALLENGE_KEY =
  "quiz-master-daily-challenge";

const DAILY_BONUS_XP = 75;

function getLocalDateKey(
  date = new Date(),
) {
  const year =
    date.getFullYear();

  const month = String(
    date.getMonth() + 1,
  ).padStart(2, "0");

  const day = String(
    date.getDate(),
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getTodayDateKey() {
  return getLocalDateKey();
}

export function getDailyChallengeData() {
  try {
    const savedData =
      localStorage.getItem(
        DAILY_CHALLENGE_KEY,
      );

    if (!savedData) {
      return null;
    }

    const parsedData =
      JSON.parse(savedData);

    return parsedData &&
      typeof parsedData === "object"
      ? parsedData
      : null;
  } catch (error) {
    console.error(
      "Unable to read daily challenge:",
      error,
    );

    return null;
  }
}

export function isDailyChallengeCompleted() {
  const savedChallenge =
    getDailyChallengeData();

  if (!savedChallenge) {
    return false;
  }

  return (
    savedChallenge.completedDate ===
    getTodayDateKey()
  );
}

export function getDailyChallengeBonus() {
  return DAILY_BONUS_XP;
}

export function completeDailyChallenge({
  category,
  score,
  totalQuestions,
  percentage,
}) {
  const todayKey =
    getTodayDateKey();

  const existingChallenge =
    getDailyChallengeData();

  const alreadyCompleted =
    existingChallenge?.completedDate ===
    todayKey;

  if (alreadyCompleted) {
    return {
      bonusAwarded: false,
      bonusXp: 0,
      data: existingChallenge,
    };
  }

  const challengeData = {
    completedDate: todayKey,
    category,
    score,
    totalQuestions,
    percentage,
    bonusXp:
      DAILY_BONUS_XP,
    completedAt:
      new Date().toISOString(),
  };

  localStorage.setItem(
    DAILY_CHALLENGE_KEY,
    JSON.stringify(
      challengeData,
    ),
  );

  return {
    bonusAwarded: true,
    bonusXp:
      DAILY_BONUS_XP,
    data: challengeData,
  };
}

export function resetDailyChallenge() {
  localStorage.removeItem(
    DAILY_CHALLENGE_KEY,
  );
}