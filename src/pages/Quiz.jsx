import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import Confetti from "react-confetti";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  FaArrowLeft,
  FaArrowRight,
  FaCheck,
  FaClock,
  FaHome,
  FaRedo,
  FaTimes,
  FaTrophy,
} from "react-icons/fa";

import AnswerReview from "../components/quiz/AnswerReview";

import {
  prepareQuizQuestions,
} from "../utils/shuffle";

import {
  saveQuizAttempt,
} from "../utils/quizStorage";

const DEFAULT_QUESTION_TIME = 15;

function Quiz({
  quiz,
  settings,
  goHome,
}) {
  const questionTime =
    Number(
      settings?.timePerQuestion,
    ) ||
    DEFAULT_QUESTION_TIME;


const [questions, setQuestions] =
  useState(() =>
    prepareQuizQuestions(
      quiz?.questions || [],
      settings,
    ),
  );

  const [
    currentQuestionIndex,
    setCurrentQuestionIndex,
  ] = useState(0);

  const [
    selectedAnswer,
    setSelectedAnswer,
  ] = useState(null);

  const [answers, setAnswers] =
    useState([]);

  const [score, setScore] =
    useState(0);

const [timeLeft, setTimeLeft] =
  useState(questionTime);

  const [isAnswered, setIsAnswered] =
    useState(false);

  const [isFinished, setIsFinished] =
    useState(false);

  const [bestScore, setBestScore] =
    useState(0);

  const [showReview, setShowReview] =
    useState(false);

  const totalQuestions =
    questions.length;

  const currentQuestion =
    questions[currentQuestionIndex];

  const progress =
    totalQuestions > 0
      ? ((currentQuestionIndex + 1) /
          totalQuestions) *
        100
      : 0;

const storageKey = useMemo(() => {
  const categoryKey = quiz.category
    .toLowerCase()
    .replaceAll(" ", "-");

  const difficultyKey = (
    settings?.difficulty || "Mixed"
  )
    .toLowerCase()
    .replaceAll(" ", "-");

  return `quiz-high-score-${categoryKey}-${difficultyKey}`;
}, [
  quiz.category,
  settings?.difficulty,
]);

  useEffect(() => {
    const savedScore = Number(
      localStorage.getItem(
        storageKey,
      ) || 0,
    );

    setBestScore(savedScore);
  }, [storageKey]);

  const finishQuiz = useCallback(
    (finalScore) => {
      setIsFinished(true);

      const percentage =
        totalQuestions > 0
          ? Math.round(
              (finalScore /
                totalQuestions) *
                100,
            )
          : 0;

saveQuizAttempt({
  category: quiz.category,

  difficulty:
    settings?.difficulty || "Mixed",

  score: finalScore,
  totalQuestions,
  percentage,
});

      const previousBest = Number(
        localStorage.getItem(
          storageKey,
        ) || 0,
      );

      if (
        finalScore > previousBest
      ) {
        localStorage.setItem(
          storageKey,
          String(finalScore),
        );

        setBestScore(finalScore);
      } else {
        setBestScore(previousBest);
      }
    },
  [
    quiz.category,
    settings?.difficulty,
    storageKey,
    totalQuestions,
  ],
  );

const moveToNextQuestion =
  useCallback(() => {
    if (
      currentQuestionIndex <
      totalQuestions - 1
    ) {
      setCurrentQuestionIndex(
        (previous) =>
          previous + 1,
      );

      setSelectedAnswer(null);
      setIsAnswered(false);
      setTimeLeft(questionTime);
    } else {
      finishQuiz(score);
    }
  }, [
    currentQuestionIndex,
    finishQuiz,
    questionTime,
    score,
    totalQuestions,
  ]);

  const saveCurrentAnswer =
    useCallback(
      (answerValue) => {
        const answerRecord = {
          question:
            currentQuestion.question,

          selectedAnswer:
            answerValue,

          correctAnswer:
            currentQuestion.answer,

          isCorrect:
            answerValue ===
            currentQuestion.answer,
        };

        setAnswers((previous) => {
          const existingIndex =
            previous.findIndex(
              (item) =>
                item.question ===
                currentQuestion.question,
            );

          if (
            existingIndex !== -1
          ) {
            const updatedAnswers = [
              ...previous,
            ];

            updatedAnswers[
              existingIndex
            ] = answerRecord;

            return updatedAnswers;
          }

          return [
            ...previous,
            answerRecord,
          ];
        });
      },
      [currentQuestion],
    );

  const handleAnswer = (
    answer,
  ) => {
    if (isAnswered) {
      return;
    }

    setSelectedAnswer(answer);
    setIsAnswered(true);

    saveCurrentAnswer(answer);

    if (
      answer ===
      currentQuestion.answer
    ) {
      setScore(
        (previous) =>
          previous + 1,
      );
    }
  };

  const handleNext = () => {
    moveToNextQuestion();
  };

  const handleTimeUp =
    useCallback(() => {
      if (
        isAnswered ||
        isFinished ||
        !currentQuestion
      ) {
        return;
      }

      setIsAnswered(true);
      setSelectedAnswer(null);

      saveCurrentAnswer(null);
    }, [
      currentQuestion,
      isAnswered,
      isFinished,
      saveCurrentAnswer,
    ]);

  useEffect(() => {
    if (
      isAnswered ||
      isFinished ||
      timeLeft <= 0
    ) {
      return undefined;
    }

    const timerId =
      window.setTimeout(() => {
        setTimeLeft(
          (previous) =>
            previous - 1,
        );
      }, 1000);

    return () =>
      window.clearTimeout(
        timerId,
      );
  }, [
    isAnswered,
    isFinished,
    timeLeft,
  ]);

  useEffect(() => {
    if (
      timeLeft === 0 &&
      !isAnswered &&
      !isFinished
    ) {
      handleTimeUp();
    }
  }, [
    handleTimeUp,
    isAnswered,
    isFinished,
    timeLeft,
  ]);

const restartQuiz = () => {
  setQuestions(
    prepareQuizQuestions(
      quiz.questions,
      settings,
    ),
  );

  setCurrentQuestionIndex(0);
  setSelectedAnswer(null);
  setAnswers([]);
  setScore(0);
  setTimeLeft(questionTime);
  setIsAnswered(false);
  setIsFinished(false);
  setShowReview(false);
};

  if (
    !currentQuestion &&
    !isFinished
  ) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6 text-slate-900 dark:bg-slate-950 dark:text-white">
        <div className="text-center">
          <h1 className="text-3xl font-black">
            No questions available
          </h1>

          <button
            type="button"
            onClick={goHome}
            className="mt-6 rounded-xl bg-cyan-500 px-6 py-3 font-bold text-white"
          >
            Return home
          </button>
        </div>
      </div>
    );
  }

  if (isFinished) {
    const percentage =
      totalQuestions > 0
        ? Math.round(
            (score /
              totalQuestions) *
              100,
          )
        : 0;

    const incorrectAnswers =
      answers.filter(
        (answer) =>
          answer.selectedAnswer &&
          !answer.isCorrect,
      ).length;

    const unansweredQuestions =
      answers.filter(
        (answer) =>
          !answer.selectedAnswer,
      ).length;

    const isNewBest =
      score > 0 &&
      score >= bestScore;

    return (
      <div className="relative min-h-screen overflow-hidden bg-slate-50 px-5 py-24 text-slate-900 transition-colors dark:bg-slate-950 dark:text-white">
        {score > 0 && (
          <Confetti
            recycle={false}
            numberOfPieces={300}
            gravity={0.15}
          />
        )}

        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl dark:bg-cyan-500/10" />

          <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-500/10" />
        </div>

        <div className="relative mx-auto max-w-3xl">
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
              y: 25,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            className="rounded-[2rem] border border-slate-200 bg-white/90 p-7 text-center shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/90 sm:p-10"
          >
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-yellow-400 to-orange-500 text-4xl text-white shadow-xl shadow-orange-500/20">
              <FaTrophy />
            </div>

            <p className="mt-7 text-sm font-bold uppercase tracking-[0.25em] text-cyan-600 dark:text-cyan-400">
              Quiz completed
            </p>

            <h1 className="mt-3 text-4xl font-black sm:text-5xl">
              Great work!
            </h1>

<p className="mt-4 text-slate-600 dark:text-slate-400">
  You completed the{" "}
  <span className="font-bold text-slate-900 dark:text-white">
    {settings?.difficulty || "Mixed"}
  </span>{" "}
  level {quiz.category} quiz.
</p>

            <div className="mx-auto mt-8 flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-violet-600 p-2 shadow-2xl shadow-cyan-500/20">
              <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white dark:bg-slate-900">
                <span className="text-4xl font-black">
                  {percentage}%
                </span>

                <span className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Final score
                </span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <ResultStat
                label="Correct"
                value={score}
                type="correct"
              />

              <ResultStat
                label="Incorrect"
                value={
                  incorrectAnswers
                }
                type="wrong"
              />

              <ResultStat
                label="Unanswered"
                value={
                  unansweredQuestions
                }
                type="unanswered"
              />

              <ResultStat
                label="Best score"
                value={`${bestScore}/${totalQuestions}`}
              />
            </div>

            {isNewBest && (
              <p className="mt-5 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                New personal best
                achieved!
              </p>
            )}

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={
                  restartQuiz
                }
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3.5 font-bold text-white shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5"
              >
                <FaRedo />

                Restart
              </button>

              <button
                type="button"
                onClick={() =>
                  setShowReview(
                    (previous) =>
                      !previous,
                  )
                }
                className="rounded-xl border border-violet-200 bg-violet-50 px-5 py-3.5 font-bold text-violet-700 transition hover:bg-violet-100 dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-300"
              >
                {showReview
                  ? "Hide review"
                  : "Review answers"}
              </button>

              <button
                type="button"
                onClick={goHome}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-5 py-3.5 font-bold text-slate-700 transition hover:bg-slate-200 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                <FaHome />

                Home
              </button>
            </div>
          </motion.div>

          <AnimatePresence>
            {showReview && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: 25,
                }}
                className="mt-8 rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/90 sm:p-8"
              >
                <AnswerReview
                  answers={answers}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 px-5 pb-16 pt-24 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white sm:px-8">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl dark:bg-cyan-500/10" />

        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-500/10" />
      </div>

      <div className="relative mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={goHome}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:-translate-x-1 dark:border-white/10 dark:bg-white/5 dark:text-white"
          >
            <FaArrowLeft />
          </button>

          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
              {settings?.difficulty || "Mixed"} level
            </p>

            <h1 className="mt-1 text-xl font-black sm:text-2xl">
              {quiz.category} Quiz
            </h1>
          </div>

          <div
            className={`flex min-w-20 items-center justify-center gap-2 rounded-xl border px-3 py-2.5 font-black ${
              timeLeft <= 5
                ? "border-red-200 bg-red-50 text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400"
                : "border-cyan-200 bg-cyan-50 text-cyan-700 dark:border-cyan-500/20 dark:bg-cyan-500/10 dark:text-cyan-300"
            }`}
          >
            <FaClock />

            <span>
              {timeLeft}s
            </span>
          </div>
        </div>

        <div className="mb-8 rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
          <div className="mb-3 flex items-center justify-between text-sm font-semibold">
            <span className="text-slate-600 dark:text-slate-300">
              Question{" "}
              {currentQuestionIndex +
                1}{" "}
              of {totalQuestions}
            </span>

            <span className="text-cyan-600 dark:text-cyan-400">
              {Math.round(
                progress,
              )}
              %
            </span>
          </div>

          <div className="h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
            <motion.div
              animate={{
                width: `${progress}%`,
              }}
              transition={{
                duration: 0.4,
              }}
              className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-violet-600"
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={
              currentQuestionIndex
            }
            initial={{
              opacity: 0,
              x: 35,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: -35,
            }}
            className="rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-2xl shadow-slate-200/60 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/90 dark:shadow-none sm:p-9"
          >
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
              Select one answer
            </p>

            <h2 className="mt-4 text-2xl font-black leading-relaxed sm:text-3xl">
              {
                currentQuestion.question
              }
            </h2>

            <div className="mt-8 space-y-4">
              {currentQuestion.options.map(
                (
                  option,
                  index,
                ) => {
                  const isSelected =
                    selectedAnswer ===
                    option;

                  const isCorrect =
                    option ===
                    currentQuestion.answer;

                  let optionClass =
                    "border-slate-200 bg-slate-50 text-slate-800 hover:border-cyan-400 hover:bg-cyan-50 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:hover:border-cyan-500/50 dark:hover:bg-cyan-500/10";

                  if (
                    isAnswered &&
                    isCorrect
                  ) {
                    optionClass =
                      "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400";
                  } else if (
                    isAnswered &&
                    isSelected &&
                    !isCorrect
                  ) {
                    optionClass =
                      "border-red-500 bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400";
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        handleAnswer(
                          option,
                        )
                      }
                      disabled={
                        isAnswered
                      }
                      className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left font-semibold transition-all duration-200 sm:p-5 ${optionClass}`}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-sm font-black shadow-sm dark:bg-slate-800">
                        {String.fromCharCode(
                          65 +
                            index,
                        )}
                      </span>

                      <span className="flex-1">
                        {option}
                      </span>

                      {isAnswered &&
                        isCorrect && (
                          <FaCheck className="text-emerald-500" />
                        )}

                      {isAnswered &&
                        isSelected &&
                        !isCorrect && (
                          <FaTimes className="text-red-500" />
                        )}
                    </button>
                  );
                },
              )}
            </div>

            {isAnswered && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 8,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                className={`mt-6 rounded-2xl p-4 text-sm font-semibold ${
                  selectedAnswer ===
                  currentQuestion.answer
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                    : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"
                }`}
              >
                {selectedAnswer ===
                currentQuestion.answer
                  ? "Correct answer! Well done."
                  : selectedAnswer
                    ? `The correct answer is: ${currentQuestion.answer}`
                    : `Time is over. The correct answer is: ${currentQuestion.answer}`}
              </motion.div>
            )}

            <div className="mt-8 flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                Current score:{" "}
                {score}
              </p>

              <button
                type="button"
                onClick={
                  handleNext
                }
                disabled={
                  !isAnswered
                }
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {currentQuestionIndex ===
                totalQuestions - 1
                  ? "View result"
                  : "Next question"}

                <FaArrowRight />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function ResultStat({
  label,
  value,
  type = "default",
}) {
  const styles = {
    default:
      "border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/5",

    correct:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300",

    wrong:
      "border-red-200 bg-red-50 text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300",

    unanswered:
      "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300",
  };

  return (
    <div
      className={`rounded-2xl border p-4 ${styles[type]}`}
    >
      <p className="text-2xl font-black">
        {value}
      </p>

      <p className="mt-1 text-xs font-semibold opacity-70">
        {label}
      </p>
    </div>
  );
}

export default Quiz;