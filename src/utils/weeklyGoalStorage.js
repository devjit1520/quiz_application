const WEEKLY_GOAL_STORAGE_KEY =
  "quiz-master-weekly-goal";

const DEFAULT_WEEKLY_TARGET = 5;

export const weeklyGoalOptions = [
  3,
  5,
  7,
  10,
];

function getLocalDateKey(
  dateValue = new Date(),
) {
  const date =
    dateValue instanceof Date
      ? dateValue
      : new Date(dateValue);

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

export function getWeekStartDate(
  dateValue = new Date(),
) {
  const date =
    dateValue instanceof Date
      ? new Date(dateValue)
      : new Date(dateValue);

  date.setHours(0, 0, 0, 0);

  const dayOfWeek =
    date.getDay();

  const daysSinceMonday =
    dayOfWeek === 0
      ? 6
      : dayOfWeek - 1;

  date.setDate(
    date.getDate() -
      daysSinceMonday,
  );

  return date;
}

export function getWeekEndDate(
  dateValue = new Date(),
) {
  const startDate =
    getWeekStartDate(
      dateValue,
    );

  const endDate =
    new Date(startDate);

  endDate.setDate(
    startDate.getDate() + 6,
  );

  endDate.setHours(
    23,
    59,
    59,
    999,
  );

  return endDate;
}

export function getWeekKey(
  dateValue = new Date(),
) {
  const weekStart =
    getWeekStartDate(
      dateValue,
    );

  return getLocalDateKey(
    weekStart,
  );
}

export function getWeeklyGoal() {
  const currentWeekKey =
    getWeekKey();

  try {
    const savedValue =
      localStorage.getItem(
        WEEKLY_GOAL_STORAGE_KEY,
      );

    if (!savedValue) {
      return {
        target:
          DEFAULT_WEEKLY_TARGET,

        weekKey:
          currentWeekKey,
      };
    }

    const parsedValue =
      JSON.parse(savedValue);

    const savedTarget =
      Number(
        parsedValue?.target,
      );

    const validTarget =
      weeklyGoalOptions.includes(
        savedTarget,
      )
        ? savedTarget
        : DEFAULT_WEEKLY_TARGET;

    if (
      parsedValue?.weekKey !==
      currentWeekKey
    ) {
      const newWeekGoal = {
        target: validTarget,
        weekKey:
          currentWeekKey,
      };

      localStorage.setItem(
        WEEKLY_GOAL_STORAGE_KEY,
        JSON.stringify(
          newWeekGoal,
        ),
      );

      return newWeekGoal;
    }

    return {
      target: validTarget,

      weekKey:
        currentWeekKey,
    };
  } catch (error) {
    console.error(
      "Unable to read weekly goal:",
      error,
    );

    return {
      target:
        DEFAULT_WEEKLY_TARGET,

      weekKey:
        currentWeekKey,
    };
  }
}

export function saveWeeklyGoal(
  target,
) {
  const numericTarget =
    Number(target);

  const validTarget =
    weeklyGoalOptions.includes(
      numericTarget,
    )
      ? numericTarget
      : DEFAULT_WEEKLY_TARGET;

  const weeklyGoal = {
    target: validTarget,

    weekKey:
      getWeekKey(),
  };

  try {
    localStorage.setItem(
      WEEKLY_GOAL_STORAGE_KEY,
      JSON.stringify(
        weeklyGoal,
      ),
    );
  } catch (error) {
    console.error(
      "Unable to save weekly goal:",
      error,
    );
  }

  return weeklyGoal;
}

export function getWeeklyAttempts(
  history = [],
) {
  const weekStart =
    getWeekStartDate();

  const weekEnd =
    getWeekEndDate();

  return history.filter(
    (attempt) => {
      if (
        !attempt?.completedAt
      ) {
        return false;
      }

      const completedDate =
        new Date(
          attempt.completedAt,
        );

      if (
        Number.isNaN(
          completedDate.getTime(),
        )
      ) {
        return false;
      }

      return (
        completedDate >=
          weekStart &&
        completedDate <=
          weekEnd
      );
    },
  );
}

export function getWeeklyGoalProgress(
  history = [],
  target,
) {
  const safeTarget =
    Math.max(
      1,
      Number(target) ||
        DEFAULT_WEEKLY_TARGET,
    );

  const weeklyAttempts =
    getWeeklyAttempts(
      history,
    );

  const completed =
    weeklyAttempts.length;

  const remaining =
    Math.max(
      safeTarget - completed,
      0,
    );

  const percentage =
    Math.min(
      Math.round(
        (completed /
          safeTarget) *
          100,
      ),
      100,
    );

  return {
    completed,
    remaining,
    percentage,

    isCompleted:
      completed >=
      safeTarget,

    weeklyAttempts,
  };
}

export function getWeekDateRange() {
  const startDate =
    getWeekStartDate();

  const endDate =
    getWeekEndDate();

  const formatter =
    new Intl.DateTimeFormat(
      "en-US",
      {
        month: "short",
        day: "numeric",
      },
    );

  return `${formatter.format(
    startDate,
  )} – ${formatter.format(
    endDate,
  )}`;
}

export function resetWeeklyGoal() {
  localStorage.removeItem(
    WEEKLY_GOAL_STORAGE_KEY,
  );
}