const ACHIEVEMENT_STORAGE_KEY =
  "quiz-master-achievements";

export const achievements = [
  {
    id: "first-quiz",
    title: "First Step",
    description:
      "Complete your first quiz.",
    icon: "trophy",
    condition: (profile) =>
      profile.totalQuizzes >= 1,
  },

  {
    id: "five-quizzes",
    title: "Quiz Explorer",
    description:
      "Complete five quizzes.",
    icon: "compass",
    condition: (profile) =>
      profile.totalQuizzes >= 5,
  },

  {
    id: "ten-quizzes",
    title: "Quiz Veteran",
    description:
      "Complete ten quizzes.",
    icon: "medal",
    condition: (profile) =>
      profile.totalQuizzes >= 10,
  },

  {
    id: "perfect-score",
    title: "Perfect Score",
    description:
      "Earn 100% in any quiz.",
    icon: "star",
    condition: (profile) =>
      profile.bestPercentage >= 100,
  },

  {
    id: "level-five",
    title: "Rising Star",
    description:
      "Reach level five.",
    icon: "bolt",
    condition: (profile) =>
      profile.level >= 5,
  },

  {
    id: "three-day-streak",
    title: "On Fire",
    description:
      "Build a three-day learning streak.",
    icon: "fire",
    condition: (profile) =>
      profile.streak >= 3,
  },

  {
    id: "thousand-xp",
    title: "XP Master",
    description:
      "Earn 1,000 total XP.",
    icon: "gem",
    condition: (profile) =>
      profile.xp >= 1000,
  },
];

export function getUnlockedAchievements() {
  try {
    const savedAchievements =
      localStorage.getItem(
        ACHIEVEMENT_STORAGE_KEY,
      );

    if (!savedAchievements) {
      return [];
    }

    const parsedAchievements =
      JSON.parse(savedAchievements);

    return Array.isArray(
      parsedAchievements,
    )
      ? parsedAchievements
      : [];
  } catch (error) {
    console.error(
      "Unable to read achievements:",
      error,
    );

    return [];
  }
}

export function saveUnlockedAchievements(
  achievementIds,
) {
  try {
    localStorage.setItem(
      ACHIEVEMENT_STORAGE_KEY,
      JSON.stringify(achievementIds),
    );
  } catch (error) {
    console.error(
      "Unable to save achievements:",
      error,
    );
  }
}

export function checkAchievements(
  profile,
) {
  const unlockedAchievements =
    getUnlockedAchievements();

  const newlyUnlocked = [];

  achievements.forEach(
    (achievement) => {
      const alreadyUnlocked =
        unlockedAchievements.includes(
          achievement.id,
        );

      if (
        !alreadyUnlocked &&
        achievement.condition(profile)
      ) {
        unlockedAchievements.push(
          achievement.id,
        );

        newlyUnlocked.push(
          achievement,
        );
      }
    },
  );

  saveUnlockedAchievements(
    unlockedAchievements,
  );

  return {
    unlockedAchievements,
    newlyUnlocked,
  };
}

export function resetAchievements() {
  localStorage.removeItem(
    ACHIEVEMENT_STORAGE_KEY,
  );
}