const QUIZ_SETTINGS_KEY =
  "quiz-master-settings";

export const defaultQuizSettings = {
  difficulty: "Mixed",
  questionCount: 3,
  timePerQuestion: 15,
  shuffleQuestions: true,
  shuffleOptions: true,
};

export function getQuizSettings() {
  try {
    const savedSettings =
      localStorage.getItem(
        QUIZ_SETTINGS_KEY,
      );

    if (!savedSettings) {
      return defaultQuizSettings;
    }

    const parsedSettings =
      JSON.parse(savedSettings);

    return {
      ...defaultQuizSettings,
      ...parsedSettings,
    };
  } catch (error) {
    console.error(
      "Unable to read quiz settings:",
      error,
    );

    return defaultQuizSettings;
  }
}

export function saveQuizSettings(
  settings,
) {
  try {
    localStorage.setItem(
      QUIZ_SETTINGS_KEY,
      JSON.stringify(settings),
    );
  } catch (error) {
    console.error(
      "Unable to save quiz settings:",
      error,
    );
  }
}