import {
  questions,
} from "../data/questions";

import {
  getQuizHistory,
} from "./quizStorage";

/* =========================================================
   STORAGE
========================================================= */

const ACHIEVEMENTS_KEY =
  "quiz-master-achievements-v2";

/* =========================================================
   HELPERS
========================================================= */

function safeArray(value) {
  return Array.isArray(value)
    ? value
    : [];
}

function safeNumber(
  value,
  fallback = 0,
) {
  const number =
    Number(value);

  return Number.isFinite(number)
    ? number
    : fallback;
}

function normalizeText(value) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

function createSlug(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(
      /[^a-z0-9]+/g,
      "-",
    )
    .replace(
      /^-|-$/g,
      "",
    );
}

/* =========================================================
   NORMALIZE HISTORY
========================================================= */

function normalizeHistory(
  history,
) {
  return safeArray(history).map(
    (attempt) => {
      const score =
        Math.max(
          0,
          safeNumber(
            attempt?.score ??
              attempt?.correctAnswers ??
              attempt?.correct,
            0,
          ),
        );

      const totalQuestions =
        Math.max(
          0,
          safeNumber(
            attempt?.totalQuestions ??
              attempt?.questionCount ??
              attempt?.questionsCount,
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
            safeNumber(
              attempt?.percentage ??
                attempt?.accuracy ??
                attempt
                  ?.scorePercentage,
              calculatedPercentage,
            ),
          ),
        );

      return {
        ...attempt,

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
          null,
      };
    },
  );
}

/* =========================================================
   QUIZ CATEGORIES
========================================================= */

const quizCategories =
  safeArray(questions)
    .map(
      (quiz) =>
        quiz?.category,
    )
    .filter(Boolean);

/* =========================================================
   BASE ACHIEVEMENTS
========================================================= */

const baseAchievements = [
  {
    id: "first-step",

    title:
      "First Step",

    description:
      "Complete your first quiz.",

    icon:
      "trophy",

    group:
      "Milestone",

    target:
      1,

    reward:
      50,

    rarity:
      "Common",

    getProgress: (
      stats,
    ) =>
      stats.totalAttempts,
  },

  {
    id:
      "quiz-explorer",

    title:
      "Quiz Explorer",

    description:
      "Complete 5 quiz challenges.",

    icon:
      "book",

    group:
      "Milestone",

    target:
      5,

    reward:
      100,

    rarity:
      "Common",

    getProgress: (
      stats,
    ) =>
      stats.totalAttempts,
  },

  {
    id:
      "quiz-veteran",

    title:
      "Quiz Veteran",

    description:
      "Complete 10 quiz challenges.",

    icon:
      "medal",

    group:
      "Milestone",

    target:
      10,

    reward:
      175,

    rarity:
      "Rare",

    getProgress: (
      stats,
    ) =>
      stats.totalAttempts,
  },

  {
    id:
      "challenge-machine",

    title:
      "Challenge Machine",

    description:
      "Complete 25 quiz challenges.",

    icon:
      "fire",

    group:
      "Milestone",

    target:
      25,

    reward:
      300,

    rarity:
      "Epic",

    getProgress: (
      stats,
    ) =>
      stats.totalAttempts,
  },

  {
    id:
      "perfect-score",

    title:
      "Perfect Score",

    description:
      "Earn 100% in any quiz.",

    icon:
      "star",

    group:
      "Performance",

    target:
      100,

    reward:
      150,

    rarity:
      "Rare",

    getProgress: (
      stats,
    ) =>
      stats.bestPercentage,
  },

  {
    id:
      "high-performer",

    title:
      "High Performer",

    description:
      "Score at least 80% in a quiz.",

    icon:
      "trophy",

    group:
      "Performance",

    target:
      80,

    reward:
      100,

    rarity:
      "Common",

    getProgress: (
      stats,
    ) =>
      stats.bestPercentage,
  },

  {
    id:
      "accuracy-master",

    title:
      "Accuracy Master",

    description:
      "Maintain at least an 80% average after completing 5 quizzes.",

    icon:
      "star",

    group:
      "Performance",

    target:
      80,

    reward:
      300,

    rarity:
      "Epic",

    getProgress: (
      stats,
    ) => {
      if (
        stats.totalAttempts <
        5
      ) {
        return 0;
      }

      return stats.averagePercentage;
    },
  },

  {
    id:
      "hard-mode-winner",

    title:
      "Hard Mode Winner",

    description:
      "Score at least 80% in a Hard challenge.",

    icon:
      "fire",

    group:
      "Performance",

    target:
      1,

    reward:
      200,

    rarity:
      "Rare",

    getProgress: (
      stats,
    ) =>
      stats.hardWins > 0
        ? 1
        : 0,
  },

  {
    id:
      "daily-recruit",

    title:
      "Daily Recruit",

    description:
      "Complete your first Daily Challenge.",

    icon:
      "bolt",

    group:
      "Daily",

    target:
      1,

    reward:
      75,

    rarity:
      "Common",

    getProgress: (
      stats,
    ) =>
      stats.dailyChallenges,
  },

  {
    id:
      "daily-warrior",

    title:
      "Daily Warrior",

    description:
      "Complete 5 Daily Challenges.",

    icon:
      "fire",

    group:
      "Daily",

    target:
      5,

    reward:
      200,

    rarity:
      "Rare",

    getProgress: (
      stats,
    ) =>
      stats.dailyChallenges,
  },

  {
    id:
      "topic-explorer",

    title:
      "Topic Explorer",

    description:
      "Complete quizzes from 3 different frontend categories.",

    icon:
      "medal",

    group:
      "Categories",

    target:
      3,

    reward:
      100,

    rarity:
      "Common",

    getProgress: (
      stats,
    ) =>
      stats.uniqueCategories,
  },

  {
    id:
      "frontend-traveler",

    title:
      "Frontend Traveler",

    description:
      "Complete quizzes from 6 different frontend categories.",

    icon:
      "medal",

    group:
      "Categories",

    target:
      6,

    reward:
      200,

    rarity:
      "Rare",

    getProgress: (
      stats,
    ) =>
      stats.uniqueCategories,
  },

  {
    id:
      "frontend-master",

    title:
      "Frontend Master",

    description:
      "Complete at least one quiz from every available category.",

    icon:
      "trophy",

    group:
      "Categories",

    target:
      quizCategories.length,

    reward:
      500,

    rarity:
      "Legendary",

    getProgress: (
      stats,
    ) =>
      stats.uniqueCategories,
  },

  {
    id:
      "question-century",

    title:
      "Question Century",

    description:
      "Answer 100 quiz questions.",

    icon:
      "medal",

    group:
      "Milestone",

    target:
      100,

    reward:
      250,

    rarity:
      "Rare",

    getProgress: (
      stats,
    ) =>
      stats.questionsAnswered,
  },

  {
    id:
      "knowledge-marathon",

    title:
      "Knowledge Marathon",

    description:
      "Answer 250 quiz questions.",

    icon:
      "trophy",

    group:
      "Milestone",

    target:
      250,

    reward:
      500,

    rarity:
      "Legendary",

    getProgress: (
      stats,
    ) =>
      stats.questionsAnswered,
  },
];

/* =========================================================
   CATEGORY MASTERY
========================================================= */

const categoryAchievements =
  quizCategories.map(
    (category) => ({
      id:
        `master-${createSlug(
          category,
        )}`,

      title:
        `${category} Master`,

      description:
        `Score at least 80% in ${category}.`,

      icon:
        category,

      group:
        "Mastery",

      target:
        80,

      reward:
        150,

      rarity:
        "Rare",

      category,

      getProgress: (
        stats,
      ) =>
        stats.categoryBest[
          category
        ] || 0,
    }),
  );

/* =========================================================
   DEFINITIONS
========================================================= */

export const achievementDefinitions =
  [
    ...baseAchievements,
    ...categoryAchievements,
  ];

/* =========================================================
   LEGACY EXPORT

   Old ProfileCard.jsx imports:
   { achievements }
========================================================= */

export const achievements =
  achievementDefinitions;

/* =========================================================
   BUILD STATS
========================================================= */

export function buildAchievementStats(
  history = getQuizHistory(),
) {
  const attempts =
    normalizeHistory(
      history,
    );

  const totalAttempts =
    attempts.length;

  const totalPercentage =
    attempts.reduce(
      (
        total,
        attempt,
      ) =>
        total +
        attempt.percentage,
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
          ...attempts.map(
            (attempt) =>
              attempt.percentage,
          ),
        )
      : 0;

  const questionsAnswered =
    attempts.reduce(
      (
        total,
        attempt,
      ) =>
        total +
        attempt.totalQuestions,
      0,
    );

  const correctAnswers =
    attempts.reduce(
      (
        total,
        attempt,
      ) =>
        total +
        attempt.score,
      0,
    );

  const dailyChallenges =
    attempts.filter(
      (attempt) =>
        attempt.mode ===
        "daily",
    ).length;

  const hardWins =
    attempts.filter(
      (attempt) =>
        normalizeText(
          attempt.difficulty,
        ) === "hard" &&
        attempt.percentage >= 80,
    ).length;

  const perfectScores =
    attempts.filter(
      (attempt) =>
        attempt.percentage ===
        100,
    ).length;

  const uniqueCategorySet =
    new Set();

  attempts.forEach(
    (attempt) => {
      const matching =
        quizCategories.find(
          (category) =>
            normalizeText(
              category,
            ) ===
            normalizeText(
              attempt.category,
            ),
        );

      if (matching) {
        uniqueCategorySet.add(
          matching,
        );
      }
    },
  );

  const categoryBest = {};

  const categoryAttempts = {};

  quizCategories.forEach(
    (category) => {
      const matching =
        attempts.filter(
          (attempt) =>
            normalizeText(
              attempt.category,
            ) ===
            normalizeText(
              category,
            ),
        );

      categoryBest[
        category
      ] =
        matching.length > 0
          ? Math.max(
              ...matching.map(
                (attempt) =>
                  attempt.percentage,
              ),
            )
          : 0;

      categoryAttempts[
        category
      ] =
        matching.length;
    },
  );

  return {
    totalAttempts,

    averagePercentage,

    bestPercentage,

    questionsAnswered,

    correctAnswers,

    dailyChallenges,

    hardWins,

    perfectScores,

    uniqueCategories:
      uniqueCategorySet.size,

    totalCategories:
      quizCategories.length,

    categoryBest,

    categoryAttempts,
  };
}

/* =========================================================
   GET SAVED ACHIEVEMENTS
========================================================= */

export function getSavedAchievements() {
  try {
    const stored =
      localStorage.getItem(
        ACHIEVEMENTS_KEY,
      );

    if (!stored) {
      return {};
    }

    const parsed =
      JSON.parse(stored);

    if (
      !parsed ||
      typeof parsed !==
        "object" ||
      Array.isArray(parsed)
    ) {
      return {};
    }

    return parsed;
  } catch (error) {
    console.error(
      "Unable to read achievements:",
      error,
    );

    return {};
  }
}

/* =========================================================
   SAVE ACHIEVEMENTS
========================================================= */

export function saveAchievements(
  achievementState,
) {
  if (
    !achievementState ||
    typeof achievementState !==
      "object" ||
    Array.isArray(
      achievementState,
    )
  ) {
    return {};
  }

  try {
    localStorage.setItem(
      ACHIEVEMENTS_KEY,
      JSON.stringify(
        achievementState,
      ),
    );
  } catch (error) {
    console.error(
      "Unable to save achievements:",
      error,
    );
  }

  return achievementState;
}

/* =========================================================
   SYNC ACHIEVEMENTS
========================================================= */

export function syncAchievements(
  history = getQuizHistory(),
) {
  const stats =
    buildAchievementStats(
      history,
    );

  const saved =
    getSavedAchievements();

  const updated = {
    ...saved,
  };

  const unlockedNow = [];

  const now =
    new Date().toISOString();

  achievementDefinitions.forEach(
    (achievement) => {
      const progress =
        Math.max(
          0,
          safeNumber(
            achievement.getProgress(
              stats,
            ),
            0,
          ),
        );

      const requirementMet =
        progress >=
        achievement.target;

      const existing =
        saved[
          achievement.id
        ];

      const alreadyUnlocked =
        Boolean(
          existing?.unlocked,
        );

      if (
        alreadyUnlocked
      ) {
        updated[
          achievement.id
        ] = {
          ...existing,

          unlocked:
            true,

          unlockedAt:
            existing
              ?.unlockedAt ||
            now,
        };

        return;
      }

      if (
        requirementMet
      ) {
        const unlockedAchievement =
          {
            ...achievement,

            unlocked:
              true,

            unlockedAt:
              now,
          };

        updated[
          achievement.id
        ] = {
          unlocked:
            true,

          unlockedAt:
            now,
        };

        unlockedNow.push(
          unlockedAchievement,
        );
      }
    },
  );

  saveAchievements(
    updated,
  );

  return {
    stats,

    saved:
      updated,

    unlockedNow,
  };
}

/* =========================================================
   CHECK ACHIEVEMENTS

   Compatibility with the current Quiz.jsx:

   const {
     newlyUnlocked,
   } = checkAchievements(...);
========================================================= */

export function checkAchievements(
  historyOrContext,
) {
  let history;

  if (
    Array.isArray(
      historyOrContext,
    )
  ) {
    history =
      historyOrContext;
  } else if (
    Array.isArray(
      historyOrContext?.history,
    )
  ) {
    history =
      historyOrContext.history;
  } else {
    /*
      Older Quiz.jsx passed the updated profile
      into this function.

      Achievements are now calculated from quiz history,
      so a profile object is safely ignored.
    */

    history =
      getQuizHistory();
  }

  const result =
    syncAchievements(
      history,
    );

  return {
    newlyUnlocked:
      result.unlockedNow,

    unlockedNow:
      result.unlockedNow,

    stats:
      result.stats,

    saved:
      result.saved,
  };
}

/* =========================================================
   REGISTRY
========================================================= */

export function getAchievementRegistry(
  history = getQuizHistory(),
) {
  const {
    stats,
    saved,
  } =
    syncAchievements(
      history,
    );

  return achievementDefinitions.map(
    (achievement) => {
      const stored =
        saved[
          achievement.id
        ];

      const unlocked =
        Boolean(
          stored?.unlocked,
        );

      const rawProgress =
        Math.max(
          0,
          safeNumber(
            achievement.getProgress(
              stats,
            ),
            0,
          ),
        );

      const current =
        unlocked
          ? achievement.target
          : Math.min(
              achievement.target,
              rawProgress,
            );

      const percentage =
        achievement.target > 0
          ? Math.min(
              100,
              Math.round(
                (current /
                  achievement.target) *
                  100,
              ),
            )
          : 0;

      return {
        ...achievement,

        unlocked,

        unlockedAt:
          stored?.unlockedAt ||
          null,

        progress: {
          current,

          target:
            achievement.target,

          percentage,
        },
      };
    },
  );
}

/* =========================================================
   GET ONE
========================================================= */

export function getAchievementById(
  achievementId,
  history = getQuizHistory(),
) {
  if (!achievementId) {
    return null;
  }

  return (
    getAchievementRegistry(
      history,
    ).find(
      (achievement) =>
        achievement.id ===
        achievementId,
    ) || null
  );
}

/* =========================================================
   UNLOCKED
========================================================= */

export function getUnlockedAchievements(
  history = getQuizHistory(),
) {
  return getAchievementRegistry(
    history,
  ).filter(
    (achievement) =>
      achievement.unlocked,
  );
}

/* =========================================================
   LOCKED
========================================================= */

export function getLockedAchievements(
  history = getQuizHistory(),
) {
  return getAchievementRegistry(
    history,
  ).filter(
    (achievement) =>
      !achievement.unlocked,
  );
}

/* =========================================================
   RECENT
========================================================= */

export function getRecentAchievements(
  history = getQuizHistory(),
  limit = 3,
) {
  const safeLimit =
    Math.max(
      1,
      safeNumber(
        limit,
        3,
      ),
    );

  return getUnlockedAchievements(
    history,
  )
    .filter(
      (achievement) =>
        achievement.unlockedAt,
    )
    .sort(
      (
        first,
        second,
      ) =>
        new Date(
          second.unlockedAt,
        ).getTime() -
        new Date(
          first.unlockedAt,
        ).getTime(),
    )
    .slice(
      0,
      safeLimit,
    );
}

/* =========================================================
   SUMMARY
========================================================= */

export function getAchievementSummary(
  history = getQuizHistory(),
) {
  const registry =
    getAchievementRegistry(
      history,
    );

  const unlocked =
    registry.filter(
      (achievement) =>
        achievement.unlocked,
    );

  const locked =
    registry.filter(
      (achievement) =>
        !achievement.unlocked,
    );

  const totalRewards =
    unlocked.reduce(
      (
        total,
        achievement,
      ) =>
        total +
        safeNumber(
          achievement.reward,
          0,
        ),
      0,
    );

  return {
    total:
      registry.length,

    unlocked:
      unlocked.length,

    locked:
      locked.length,

    progress:
      registry.length > 0
        ? Math.round(
            (unlocked.length /
              registry.length) *
              100,
          )
        : 0,

    totalRewards,

    unlockedAchievements:
      unlocked,

    lockedAchievements:
      locked,

    recentAchievements:
      getRecentAchievements(
        history,
        3,
      ),
  };
}

/* =========================================================
   CATEGORY MASTERY
========================================================= */

export function getCategoryMastery(
  history = getQuizHistory(),
) {
  const registry =
    getAchievementRegistry(
      history,
    );

  return quizCategories.map(
    (category) => {
      const id =
        `master-${createSlug(
          category,
        )}`;

      const achievement =
        registry.find(
          (item) =>
            item.id === id,
        );

      return {
        category,

        achievement:
          achievement ||
          null,

        unlocked:
          Boolean(
            achievement
              ?.unlocked,
          ),

        progress:
          achievement
            ?.progress
            ?.percentage ||
          0,

        bestScore:
          achievement
            ?.progress
            ?.current ||
          0,
      };
    },
  );
}

/* =========================================================
   CLEAR ACHIEVEMENTS
========================================================= */

export function clearAchievementData() {
  try {
    localStorage.removeItem(
      ACHIEVEMENTS_KEY,
    );
  } catch (error) {
    console.error(
      "Unable to clear achievements:",
      error,
    );
  }
}

/* =========================================================
   EXPORT STORAGE KEY
========================================================= */

export {
  ACHIEVEMENTS_KEY,
};