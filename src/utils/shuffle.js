export function shuffleArray(array = []) {
  const shuffledArray = [...array];

  for (
    let currentIndex = shuffledArray.length - 1;
    currentIndex > 0;
    currentIndex--
  ) {
    const randomIndex = Math.floor(
      Math.random() * (currentIndex + 1)
    );

    [
      shuffledArray[currentIndex],
      shuffledArray[randomIndex],
    ] = [
      shuffledArray[randomIndex],
      shuffledArray[currentIndex],
    ];
  }

  return shuffledArray;
}

// Prepare quiz questions based on user settings
export function prepareQuizQuestions(
  questions = [],
  settings = {}
) {
  const {
    difficulty = "Mixed",
    questionCount = questions.length,
    shuffleQuestions = true,
    shuffleOptions = true,
  } = settings;

  // Filter questions by difficulty
  const filteredQuestions =
    difficulty === "Mixed"
      ? [...questions]
      : questions.filter(
          (question) =>
            question.difficulty === difficulty
        );

  // Shuffle questions if enabled
  const questionList = shuffleQuestions
    ? shuffleArray(filteredQuestions)
    : [...filteredQuestions];

  // Limit question count and shuffle options if enabled
  return questionList
    .slice(0, questionCount)
    .map((question, index) => ({
      ...question,
      id:
        question.id ??
        `question-${Date.now()}-${index}`,

      options: shuffleOptions
        ? shuffleArray(question.options)
        : [...question.options],
    }));
}