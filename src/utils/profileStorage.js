const PROFILE_STORAGE_KEY =
  "quiz-master-profile";

export const defaultProfile = {
  name: "Quiz Player",
  xp: 0,
  level: 1,
  totalQuizzes: 0,
  bestPercentage: 0,
  streak: 0,
  lastPlayedDate: null,
};

export function getProfile() {
  try {
    const savedProfile =
      localStorage.getItem(
        PROFILE_STORAGE_KEY,
      );

    if (!savedProfile) {
      return { ...defaultProfile };
    }

    const parsedProfile =
      JSON.parse(savedProfile);

    return {
      ...defaultProfile,
      ...parsedProfile,
    };
  } catch (error) {
    console.error(
      "Unable to read profile:",
      error,
    );

    return { ...defaultProfile };
  }
}

export function saveProfile(profile) {
  try {
    localStorage.setItem(
      PROFILE_STORAGE_KEY,
      JSON.stringify(profile),
    );
  } catch (error) {
    console.error(
      "Unable to save profile:",
      error,
    );
  }
}

export function calculateLevel(xp) {
  const safeXp = Math.max(
    0,
    Number(xp) || 0,
  );

  return (
    Math.floor(safeXp / 100) + 1
  );
}

export function calculateXpReward(
  percentage,
  difficulty,
) {
  const difficultyMultipliers = {
    Easy: 1,
    Medium: 1.5,
    Hard: 2,
    Mixed: 1.25,
  };

  const safePercentage = Math.max(
    0,
    Math.min(
      100,
      Number(percentage) || 0,
    ),
  );

  const multiplier =
    difficultyMultipliers[
      difficulty
    ] || 1;

  return Math.round(
    safePercentage * multiplier,
  );
}

function getLocalDateKey(dateValue) {
  const date =
    dateValue instanceof Date
      ? dateValue
      : new Date(dateValue);

  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1,
  ).padStart(2, "0");

  const day = String(
    date.getDate(),
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getDayDifference(
  previousDateValue,
  currentDateValue,
) {
  const previousDate = new Date(
    `${previousDateValue}T00:00:00`,
  );

  const currentDate = new Date(
    `${currentDateValue}T00:00:00`,
  );

  const millisecondsPerDay =
    1000 * 60 * 60 * 24;

  return Math.round(
    (currentDate - previousDate) /
      millisecondsPerDay,
  );
}

export function updateProfileAfterQuiz({
  percentage,
  difficulty,
}) {
  const currentProfile =
    getProfile();

  const safePercentage = Math.max(
    0,
    Math.min(
      100,
      Number(percentage) || 0,
    ),
  );

  const selectedDifficulty =
    difficulty || "Mixed";

  const xpReward =
    calculateXpReward(
      safePercentage,
      selectedDifficulty,
    );

  const todayKey =
    getLocalDateKey(new Date());

  let nextStreak =
    currentProfile.streak || 0;

  if (
    !currentProfile.lastPlayedDate
  ) {
    nextStreak = 1;
  } else {
    const dayDifference =
      getDayDifference(
        currentProfile.lastPlayedDate,
        todayKey,
      );

    if (dayDifference === 1) {
      nextStreak += 1;
    } else if (dayDifference > 1) {
      nextStreak = 1;
    }
  }

  const nextXp =
    currentProfile.xp + xpReward;

  const updatedProfile = {
    ...currentProfile,

    xp: nextXp,

    level:
      calculateLevel(nextXp),

    totalQuizzes:
      currentProfile.totalQuizzes +
      1,

    bestPercentage: Math.max(
      currentProfile.bestPercentage,
      safePercentage,
    ),

    streak: nextStreak,

    lastPlayedDate: todayKey,
  };

  saveProfile(updatedProfile);

  return {
    updatedProfile,
    xpReward,
  };
}

export function updateProfileName(
  name,
) {
  const currentProfile =
    getProfile();

  const cleanName =
    String(name || "").trim();

  const updatedProfile = {
    ...currentProfile,

    name:
      cleanName ||
      defaultProfile.name,
  };

  saveProfile(updatedProfile);

  return updatedProfile;
}

export function resetProfile() {
  localStorage.removeItem(
    PROFILE_STORAGE_KEY,
  );

  return { ...defaultProfile };
}

export function addBonusXp(
  bonusXp,
) {
  const currentProfile =
    getProfile();

  const safeBonusXp =
    Math.max(
      0,
      Number(bonusXp) || 0,
    );

  const nextXp =
    currentProfile.xp +
    safeBonusXp;

  const updatedProfile = {
    ...currentProfile,

    xp: nextXp,

    level:
      calculateLevel(nextXp),
  };

  saveProfile(updatedProfile);

  return updatedProfile;
}