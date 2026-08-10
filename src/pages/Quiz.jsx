import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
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
  FaBolt,
  FaCheck,
  FaClock,
  FaCode,
  FaFire,
  FaHome,
  FaMedal,
  FaRedo,
  FaStar,
  FaTerminal,
  FaTimes,
  FaTrophy,
} from "react-icons/fa";

import AnswerReview from "../components/quiz/AnswerReview";
import LevelUpOverlay from "../components/profile/LevelUpOverlay";

import {
  questions as quizLibrary,
} from "../data/questions";

import {
  prepareQuizQuestions,
} from "../utils/shuffle";

import {
  getQuizHistory,
  saveQuizAttempt,
} from "../utils/quizStorage";

import {
  addBonusXp,
  getProfile,
  updateProfileAfterQuiz,
} from "../utils/profileStorage";

import {
  checkAchievements,
  getCategoryMastery,
} from "../utils/achievementStorage";

import {
  completeDailyChallenge,
} from "../utils/dailyChallengeStorage";

const DEFAULT_QUESTION_TIME = 15;

/* =========================================================
   ACHIEVEMENT ICONS
========================================================= */

const achievementIcons = {
  trophy: FaTrophy,
  medal: FaMedal,
  star: FaStar,
  bolt: FaBolt,
  fire: FaFire,

  JavaScript: FaCode,
  "JavaScript ES6+": FaCode,
  HTML: FaCode,
  CSS: FaCode,
  React: FaCode,
  "React Hooks": FaCode,
  "Tailwind CSS": FaCode,
  "DOM & Browser": FaCode,
  "Async JavaScript": FaCode,
  "REST API": FaCode,
  "Git & GitHub": FaCode,
  "Frontend Interview": FaTrophy,
};

/* =========================================================
   NORMALIZE
========================================================= */

function normalizeText(
  value,
) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

/* =========================================================
   GET PERSONAL BEST
========================================================= */

function getPersonalBestPercentage({
  history,
  category,
  difficulty,
  mode,
}) {
  const matchingAttempts =
    history.filter(
      (attempt) => {
        return (
          normalizeText(
            attempt.category,
          ) ===
            normalizeText(
              category,
            ) &&
          normalizeText(
            attempt.difficulty,
          ) ===
            normalizeText(
              difficulty,
            ) &&
          String(
            attempt.mode ||
              "normal",
          ) ===
            String(
              mode ||
                "normal",
            )
        );
      },
    );

  if (
    matchingAttempts.length ===
    0
  ) {
    return 0;
  }

  return Math.max(
    ...matchingAttempts.map(
      (attempt) =>
        Number(
          attempt.percentage,
        ) || 0,
    ),
  );
}

/* =========================================================
   QUIZ
========================================================= */

function Quiz({
  quiz,
  settings,
  quizMode = "normal",
  goHome,

  /*
    Optional.

    If your App.jsx later passes
    startQuiz={startQuiz},
    the Next Challenge button
    will work immediately.
  */
  startQuiz,
}) {
  const questionTime =
    Number(
      settings?.timePerQuestion,
    ) ||
    DEFAULT_QUESTION_TIME;

  const selectedDifficulty =
    settings?.difficulty ||
    "Mixed";

  /* =======================================================
     QUESTIONS
  ======================================================= */

  const [
    questions,
    setQuestions,
  ] =
    useState(() =>
      prepareQuizQuestions(
        quiz?.questions ||
          [],
        settings,
      ),
    );

  /* =======================================================
     QUIZ STATE
  ======================================================= */

  const [
    currentQuestionIndex,
    setCurrentQuestionIndex,
  ] =
    useState(0);

  const [
    selectedAnswer,
    setSelectedAnswer,
  ] =
    useState(null);

  const [
    answers,
    setAnswers,
  ] =
    useState([]);

  const [
    score,
    setScore,
  ] =
    useState(0);

  const [
    timeLeft,
    setTimeLeft,
  ] =
    useState(
      questionTime,
    );

  const [
    isAnswered,
    setIsAnswered,
  ] =
    useState(false);

  const [
    isFinished,
    setIsFinished,
  ] =
    useState(false);

  /* =======================================================
     RESULTS
  ======================================================= */

  const [
    bestPercentage,
    setBestPercentage,
  ] =
    useState(0);

  const [
    newPersonalBest,
    setNewPersonalBest,
  ] =
    useState(false);

  const [
    showReview,
    setShowReview,
  ] =
    useState(false);

  const [
    earnedXp,
    setEarnedXp,
  ] =
    useState(0);

  const [
    dailyBonusXp,
    setDailyBonusXp,
  ] =
    useState(0);

  const [
    achievementBonusXp,
    setAchievementBonusXp,
  ] =
    useState(0);

  const [
    categoryMastery,
    setCategoryMastery,
  ] =
    useState(null);

  const [
    newlyUnlockedAchievements,
    setNewlyUnlockedAchievements,
  ] =
    useState([]);

  /* =======================================================
     PROFILE
  ======================================================= */

  const [
    updatedPlayerProfile,
    setUpdatedPlayerProfile,
  ] =
    useState(null);

  const [
    previousPlayerLevel,
    setPreviousPlayerLevel,
  ] =
    useState(null);

  const [
    levelUpOpen,
    setLevelUpOpen,
  ] =
    useState(false);

  /* =======================================================
     RESULT SAVE GUARD
  ======================================================= */

  const resultSavedRef =
    useRef(false);

  /* =======================================================
     QUIZ VALUES
  ======================================================= */

  const totalQuestions =
    questions.length;

  const currentQuestion =
    questions[
      currentQuestionIndex
    ];

  const progress =
    totalQuestions > 0
      ? ((currentQuestionIndex +
          1) /
          totalQuestions) *
        100
      : 0;

  /* =======================================================
     LOAD CURRENT PERSONAL BEST
  ======================================================= */

  useEffect(() => {
    const history =
      getQuizHistory();

    const currentBest =
      getPersonalBestPercentage({
        history,

        category:
          quiz?.category,

        difficulty:
          selectedDifficulty,

        mode:
          quizMode,
      });

    setBestPercentage(
      currentBest,
    );
  }, [
    quiz?.category,
    quizMode,
    selectedDifficulty,
  ]);

  /* =======================================================
     SAVE ANSWER RECORD
  ======================================================= */

const answerRecord = {
  questionId:
    currentQuestion.id,

  question:
    currentQuestion.question,

  difficulty:
    currentQuestion.difficulty ||
    selectedDifficulty,

  options:
    Array.isArray(
      currentQuestion.options,
    )
      ? [
          ...currentQuestion.options,
        ]
      : [],

  selectedAnswer:
    answerValue,

  correctAnswer:
    currentQuestion.answer,

  explanation:
    currentQuestion.explanation ||
    "",

  isCorrect:
    answerValue ===
    currentQuestion.answer,
};

  /* =======================================================
     FINISH QUIZ
  ======================================================= */

  const finishQuiz =
    useCallback(
      (
        finalScore,
      ) => {
        if (
          resultSavedRef.current
        ) {
          setIsFinished(
            true,
          );

          return;
        }

        resultSavedRef.current =
          true;

        /* ===============================================
           PERCENTAGE
        =============================================== */

        const percentage =
          totalQuestions > 0
            ? Math.round(
                (finalScore /
                  totalQuestions) *
                  100,
              )
            : 0;

        /* ===============================================
           PREVIOUS BEST
        =============================================== */

        const historyBefore =
          getQuizHistory();

        const previousBest =
          getPersonalBestPercentage({
            history:
              historyBefore,

            category:
              quiz.category,

            difficulty:
              selectedDifficulty,

            mode:
              quizMode,
          });

        /* ===============================================
           SAVE ATTEMPT
        =============================================== */

        saveQuizAttempt({
          category:
            quiz.category,

          difficulty:
            selectedDifficulty,

          score:
            finalScore,

          totalQuestions,

          percentage,

          mode:
            quizMode,
        });

        /* ===============================================
           PERSONAL BEST
        =============================================== */

        const isFirstAttempt =
          historyBefore.filter(
            (attempt) =>
              normalizeText(
                attempt.category,
              ) ===
                normalizeText(
                  quiz.category,
                ) &&
              normalizeText(
                attempt.difficulty,
              ) ===
                normalizeText(
                  selectedDifficulty,
                ) &&
              attempt.mode ===
                quizMode,
          ).length === 0;

        const isNewBest =
          isFirstAttempt ||
          percentage >
            previousBest;

        setNewPersonalBest(
          isNewBest,
        );

        setBestPercentage(
          Math.max(
            previousBest,
            percentage,
          ),
        );

        /* ===============================================
           PROFILE BEFORE QUIZ
        =============================================== */

        const profileBeforeQuiz =
          getProfile();

        setPreviousPlayerLevel(
          profileBeforeQuiz.level,
        );

        /* ===============================================
           NORMAL QUIZ XP
        =============================================== */

        const profileResult =
          updateProfileAfterQuiz({
            percentage,

            difficulty:
              selectedDifficulty,
          });

        let updatedProfile =
          profileResult.updatedProfile;

        const xpReward =
          profileResult.xpReward;

        /* ===============================================
           DAILY CHALLENGE BONUS
        =============================================== */

        let awardedDailyBonus =
          0;

        if (
          quizMode ===
          "daily"
        ) {
          const challengeResult =
            completeDailyChallenge({
              category:
                quiz.category,

              score:
                finalScore,

              totalQuestions,

              percentage,
            });

          if (
            challengeResult.bonusAwarded
          ) {
            awardedDailyBonus =
              challengeResult.bonusXp;

            updatedProfile =
              addBonusXp(
                awardedDailyBonus,
              );
          }
        }

        /* ===============================================
           ACHIEVEMENTS

           saveQuizAttempt() has already executed,
           so achievementStorage can now read the
           latest quiz attempt from history.
        =============================================== */

        const achievementResult =
          checkAchievements();

        const unlocked =
          Array.isArray(
            achievementResult
              ?.newlyUnlocked,
          )
            ? achievementResult.newlyUnlocked
            : [];

        /* ===============================================
           ACHIEVEMENT XP
        =============================================== */

        const achievementXp =
          unlocked.reduce(
            (
              total,
              achievement,
            ) =>
              total +
              (Number(
                achievement
                  ?.reward,
              ) || 0),
            0,
          );

        if (
          achievementXp > 0
        ) {
          updatedProfile =
            addBonusXp(
              achievementXp,
            );
        }

        /* ===============================================
           MASTERY
        =============================================== */

        const historyAfter =
          getQuizHistory();

        const mastery =
          getCategoryMastery(
            historyAfter,
          ).find(
            (item) =>
              item.category ===
              quiz.category,
          );

        /* ===============================================
           SAVE RESULT STATE
        =============================================== */

        setEarnedXp(
          xpReward,
        );

        setDailyBonusXp(
          awardedDailyBonus,
        );

        setAchievementBonusXp(
          achievementXp,
        );

        setCategoryMastery(
          mastery ||
            null,
        );

        setUpdatedPlayerProfile(
          updatedProfile,
        );

        setNewlyUnlockedAchievements(
          unlocked,
        );

        /* ===============================================
           LEVEL UP
        =============================================== */

        if (
          updatedProfile.level >
          profileBeforeQuiz.level
        ) {
          setLevelUpOpen(
            true,
          );
        }

        setIsFinished(
          true,
        );
      },
      [
        quiz.category,
        quizMode,
        selectedDifficulty,
        totalQuestions,
      ],
    );

  /* =======================================================
     NEXT QUESTION
  ======================================================= */

  const moveToNextQuestion =
    useCallback(
      (
        finalScore,
      ) => {
        if (
          currentQuestionIndex <
          totalQuestions - 1
        ) {
          setCurrentQuestionIndex(
            (previous) =>
              previous + 1,
          );

          setSelectedAnswer(
            null,
          );

          setIsAnswered(
            false,
          );

          setTimeLeft(
            questionTime,
          );
        } else {
          finishQuiz(
            finalScore,
          );
        }
      },
      [
        currentQuestionIndex,
        finishQuiz,
        questionTime,
        totalQuestions,
      ],
    );

  /* =======================================================
     ANSWER
  ======================================================= */

  const handleAnswer = (
    answer,
  ) => {
    if (
      isAnswered ||
      !currentQuestion
    ) {
      return;
    }

    const isCorrect =
      answer ===
      currentQuestion.answer;

    setSelectedAnswer(
      answer,
    );

    setIsAnswered(
      true,
    );

    saveAnswerRecord(
      answer,
    );

    if (isCorrect) {
      setScore(
        (previous) =>
          previous + 1,
      );
    }
  };

  /* =======================================================
     NEXT
  ======================================================= */

  const handleNext = () => {
    if (
      !isAnswered ||
      !currentQuestion
    ) {
      return;
    }

    const recordedCorrect =
      answers.filter(
        (answer) =>
          answer.isCorrect,
      ).length;

    moveToNextQuestion(
      Math.max(
        score,
        recordedCorrect,
      ),
    );
  };

  /* =======================================================
     TIME UP
  ======================================================= */

  const handleTimeUp =
    useCallback(() => {
      if (
        isAnswered ||
        isFinished ||
        !currentQuestion
      ) {
        return;
      }

      setSelectedAnswer(
        null,
      );

      setIsAnswered(
        true,
      );

      saveAnswerRecord(
        null,
      );
    }, [
      currentQuestion,
      isAnswered,
      isFinished,
      saveAnswerRecord,
    ]);

  /* =======================================================
     TIMER
  ======================================================= */

  useEffect(() => {
    if (
      isAnswered ||
      isFinished ||
      timeLeft <= 0
    ) {
      return undefined;
    }

    const timerId =
      window.setTimeout(
        () => {
          setTimeLeft(
            (previous) =>
              Math.max(
                previous - 1,
                0,
              ),
          );
        },
        1000,
      );

    return () => {
      window.clearTimeout(
        timerId,
      );
    };
  }, [
    isAnswered,
    isFinished,
    timeLeft,
  ]);

  /* =======================================================
     TIMER FINISH
  ======================================================= */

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

  /* =======================================================
     RESTART
  ======================================================= */

  const restartQuiz =
    () => {
      if (
        quizMode ===
        "daily"
      ) {
        return;
      }

      setQuestions(
        prepareQuizQuestions(
          quiz.questions,
          settings,
        ),
      );

      setCurrentQuestionIndex(
        0,
      );

      setSelectedAnswer(
        null,
      );

      setAnswers([]);

      setScore(0);

      setTimeLeft(
        questionTime,
      );

      setIsAnswered(
        false,
      );

      setIsFinished(
        false,
      );

      setShowReview(
        false,
      );

      setEarnedXp(
        0,
      );

      setDailyBonusXp(
        0,
      );

      setAchievementBonusXp(
        0,
      );

      setNewPersonalBest(
        false,
      );

      setCategoryMastery(
        null,
      );

      setNewlyUnlockedAchievements(
        [],
      );

      setUpdatedPlayerProfile(
        null,
      );

      setPreviousPlayerLevel(
        null,
      );

      setLevelUpOpen(
        false,
      );

      resultSavedRef.current =
        false;
    };

/* =========================================================
   PRACTICE MISTAKES
========================================================= */

const practiceMistakes =
  () => {
    if (
      quizMode === "daily"
    ) {
      return;
    }

    const mistakeIds =
      new Set(
        answers
          .filter(
            (answer) =>
              !answer.isCorrect,
          )
          .map(
            (answer) =>
              answer.questionId,
          ),
      );

    if (
      mistakeIds.size ===
      0
    ) {
      return;
    }

    const mistakeQuestions =
      questions.filter(
        (question) =>
          mistakeIds.has(
            question.id,
          ),
      );

    if (
      mistakeQuestions.length ===
      0
    ) {
      return;
    }

    setQuestions(
      mistakeQuestions,
    );

    setCurrentQuestionIndex(
      0,
    );

    setSelectedAnswer(
      null,
    );

    setAnswers([]);

    setScore(0);

    setTimeLeft(
      questionTime,
    );

    setIsAnswered(
      false,
    );

    setIsFinished(
      false,
    );

    setShowReview(
      false,
    );

    setEarnedXp(
      0,
    );

    setDailyBonusXp(
      0,
    );

    setAchievementBonusXp(
      0,
    );

    setNewPersonalBest(
      false,
    );

    setCategoryMastery(
      null,
    );

    setNewlyUnlockedAchievements(
      [],
    );

    setUpdatedPlayerProfile(
      null,
    );

    setPreviousPlayerLevel(
      null,
    );

    setLevelUpOpen(
      false,
    );

    resultSavedRef.current =
      false;

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* =======================================================
     EMPTY
  ======================================================= */

  if (
    !currentQuestion &&
    !isFinished
  ) {
    return (
      <EmptyQuizState
        goHome={goHome}
      />
    );
  }

  /* =======================================================
     RESULT
  ======================================================= */

  if (isFinished) {
    return (
      <QuizResult
        answers={
          answers
        }

        totalQuestions={
          totalQuestions
        }

        bestPercentage={
          bestPercentage
        }

        newPersonalBest={
          newPersonalBest
        }

        selectedDifficulty={
          selectedDifficulty
        }

        quiz={
          quiz
        }

        quizMode={
          quizMode
        }

        earnedXp={
          earnedXp
        }

        dailyBonusXp={
          dailyBonusXp
        }

        achievementBonusXp={
          achievementBonusXp
        }

        categoryMastery={
          categoryMastery
        }

        updatedPlayerProfile={
          updatedPlayerProfile
        }

        newlyUnlockedAchievements={
          newlyUnlockedAchievements
        }

        showReview={
          showReview
        }

        setShowReview={
          setShowReview
        }

        restartQuiz={
          restartQuiz
        }

          practiceMistakes={
    practiceMistakes
  }

        goHome={
          goHome
        }

        startQuiz={
          startQuiz
        }

        levelUpOpen={
          levelUpOpen
        }

        setLevelUpOpen={
          setLevelUpOpen
        }

        previousPlayerLevel={
          previousPlayerLevel
        }
      />
    );
  }

  /* =======================================================
     TIMER %
  ======================================================= */

  const timerPercentage =
    Math.max(
      0,
      Math.min(
        100,
        (timeLeft /
          questionTime) *
          100,
      ),
    );

  /* =======================================================
     QUIZ UI
  ======================================================= */

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050703] px-4 pb-12 pt-20 text-white sm:px-7">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(141,251,86,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(141,251,86,0.025)_1px,transparent_1px)] bg-[size:44px_44px]" />

        <div className="absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-[#8dfb56]/7 blur-[140px]" />

        <div className="absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[#65d8ff]/7 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-5xl">
        <QuizTopBar
          goHome={
            goHome
          }
          quiz={
            quiz
          }
          quizMode={
            quizMode
          }
          selectedDifficulty={
            selectedDifficulty
          }
          timeLeft={
            timeLeft
          }
        />

        {/* =================================================
            PROGRESS + TIMER
        ================================================= */}

        <div className="mb-5 grid gap-4 lg:grid-cols-[1fr_auto]">
          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
            <div className="flex items-center justify-between gap-4 font-terminal text-[10px] font-black uppercase tracking-[0.12em]">
              <span className="text-slate-500">
                question_sequence
              </span>

              <span className="text-[#8dfb56]">
                {currentQuestionIndex +
                  1}
                /
                {totalQuestions}
              </span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-sm bg-white/5">
              <motion.div
                animate={{
                  width:
                    `${progress}%`,
                }}
                transition={{
                  duration:
                    0.35,
                }}
                className="h-full bg-[#8dfb56]"
              />
            </div>
          </div>

          <div className="min-w-52 rounded-xl border border-white/10 bg-white/[0.025] p-4">
            <div className="flex items-center justify-between font-terminal text-[10px] font-black uppercase tracking-[0.1em]">
              <span className="text-slate-500">
                timer_status
              </span>

              <span
                className={
                  timeLeft <=
                  5
                    ? "text-[#ff817a]"
                    : "text-[#ffbd59]"
                }
              >
                {timeLeft}s
              </span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-sm bg-white/5">
              <motion.div
                animate={{
                  width:
                    `${timerPercentage}%`,
                }}
                className={
                  timeLeft <=
                  5
                    ? "h-full bg-[#ff675f]"
                    : "h-full bg-[#ffbd59]"
                }
              />
            </div>
          </div>
        </div>

        {/* =================================================
            QUESTION
        ================================================= */}

        <AnimatePresence
          mode="wait"
        >
          <motion.section
            key={
              currentQuestion.id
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
            transition={{
              duration:
                0.3,
            }}
            className="terminal-panel relative overflow-hidden rounded-2xl"
          >
            <div className="noise-layer" />
            <div className="scan-line" />

            {/* Header */}

            <div className="relative flex flex-col gap-4 border-b border-[#8dfb56]/15 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#ff675f]" />

                  <span className="h-3 w-3 rounded-full bg-[#ffbd45]" />

                  <span className="h-3 w-3 rounded-full bg-[#38d890]" />
                </div>

                <span className="h-5 w-px bg-white/10" />

                <p className="flex items-center gap-2 font-terminal text-xs font-black uppercase tracking-[0.14em] text-[#8dfb56]">
                  <FaTerminal />

                  question_
                  {currentQuestionIndex +
                    1}
                  .json
                </p>
              </div>

              <span className="rounded-lg border border-[#c8a5ff]/20 bg-[#c8a5ff]/7 px-3 py-1.5 font-terminal text-[9px] font-black uppercase tracking-[0.1em] text-[#c8a5ff]">
                {
                  currentQuestion.difficulty
                }
              </span>
            </div>

            {/* Body */}

            <div className="relative p-5 sm:p-8">
              <p className="font-terminal text-[10px] font-black uppercase tracking-[0.15em] text-slate-600">
                &gt; select_one_answer
              </p>

              <h1 className="mt-4 text-2xl font-black leading-relaxed text-white sm:text-3xl">
                {
                  currentQuestion.question
                }
              </h1>

              {/* Answers */}

              <div className="mt-8 grid gap-4">
                {currentQuestion.options.map(
                  (
                    option,
                    index,
                  ) => (
                    <AnswerOption
                      key={`${option}-${index}`}
                      option={
                        option
                      }
                      index={
                        index
                      }
                      isAnswered={
                        isAnswered
                      }
                      isSelected={
                        selectedAnswer ===
                        option
                      }
                      isCorrect={
                        option ===
                        currentQuestion.answer
                      }
                      onClick={() =>
                        handleAnswer(
                          option,
                        )
                      }
                    />
                  ),
                )}
              </div>

              {/* Feedback */}

              {isAnswered && (
                <AnswerFeedback
                  selectedAnswer={
                    selectedAnswer
                  }
                  correctAnswer={
                    currentQuestion.answer
                  }
                />
              )}

              {/* Footer */}

              <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-terminal text-[9px] font-black uppercase tracking-[0.12em] text-slate-600">
                    current_score
                  </p>

                  <p className="mt-2 font-terminal text-2xl font-black text-[#8dfb56]">
                    {score}/
                    {totalQuestions}
                  </p>
                </div>

                <motion.button
                  type="button"
                  onClick={
                    handleNext
                  }
                  disabled={
                    !isAnswered
                  }
                  whileHover={
                    isAnswered
                      ? {
                          y: -2,
                        }
                      : undefined
                  }
                  whileTap={
                    isAnswered
                      ? {
                          scale:
                            0.98,
                        }
                      : undefined
                  }
                  className="group flex items-center justify-center gap-3 rounded-xl border border-[#8dfb56]/40 bg-[#8dfb56] px-6 py-4 font-terminal text-xs font-black uppercase tracking-[0.08em] text-[#091206] shadow-[0_12px_40px_rgba(141,251,86,0.18)] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  {currentQuestionIndex ===
                  totalQuestions -
                    1
                    ? "Compile result"
                    : "Next question"}

                  <FaArrowRight className="transition group-hover:translate-x-1" />
                </motion.button>
              </div>
            </div>
          </motion.section>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* =========================================================
   TOP BAR
========================================================= */

function QuizTopBar({
  goHome,
  quiz,
  quizMode,
  selectedDifficulty,
  timeLeft,
}) {
  return (
    <div className="mb-6 flex items-center justify-between gap-4">
      <motion.button
        type="button"
        onClick={
          goHome
        }
        whileHover={{
          x: -3,
        }}
        whileTap={{
          scale:
            0.95,
        }}
        aria-label="Return home"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035] text-slate-300 transition hover:border-[#8dfb56]/30 hover:text-[#8dfb56]"
      >
        <FaArrowLeft />
      </motion.button>

      <div className="min-w-0 text-center">
        <p className="truncate font-terminal text-[10px] font-black uppercase tracking-[0.14em] text-[#8dfb56]">
          {quizMode ===
          "daily"
            ? "daily_mission"
            : `${selectedDifficulty}_session`}
        </p>

        <h2 className="mt-1 truncate text-lg font-black sm:text-xl">
          {quiz.category} Quiz
        </h2>
      </div>

      <div
        className={`flex min-w-20 shrink-0 items-center justify-center gap-2 rounded-xl border px-3 py-2.5 font-terminal text-sm font-black ${
          timeLeft <= 5
            ? "border-[#ff675f]/30 bg-[#ff675f]/8 text-[#ff817a]"
            : "border-[#ffbd59]/25 bg-[#ffbd59]/7 text-[#ffbd59]"
        }`}
      >
        <FaClock />

        {timeLeft}s
      </div>
    </div>
  );
}

/* =========================================================
   ANSWER OPTION
========================================================= */

function AnswerOption({
  option,
  index,
  isAnswered,
  isSelected,
  isCorrect,
  onClick,
}) {
  let styleClass =
    "border-white/10 bg-white/[0.025] text-slate-200 hover:border-[#8dfb56]/30 hover:bg-[#8dfb56]/5";

  if (
    isAnswered &&
    isCorrect
  ) {
    styleClass =
      "border-[#38d890]/40 bg-[#38d890]/8 text-[#38d890]";
  } else if (
    isAnswered &&
    isSelected &&
    !isCorrect
  ) {
    styleClass =
      "border-[#ff675f]/40 bg-[#ff675f]/8 text-[#ff817a]";
  }

  return (
    <motion.button
      type="button"
      onClick={
        onClick
      }
      disabled={
        isAnswered
      }
      whileHover={
        isAnswered
          ? undefined
          : {
              x: 4,
            }
      }
      whileTap={
        isAnswered
          ? undefined
          : {
              scale:
                0.99,
            }
      }
      className={`group flex w-full items-center gap-4 rounded-xl border p-4 text-left font-semibold transition disabled:cursor-default sm:p-5 ${styleClass}`}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-black/20 font-terminal text-sm font-black">
        {String.fromCharCode(
          65 + index,
        )}
      </span>

      <span className="flex-1">
        {option}
      </span>

      {isAnswered &&
        isCorrect && (
          <FaCheck />
        )}

      {isAnswered &&
        isSelected &&
        !isCorrect && (
          <FaTimes />
        )}
    </motion.button>
  );
}

/* =========================================================
   ANSWER FEEDBACK
========================================================= */

function AnswerFeedback({
  selectedAnswer,
  correctAnswer,
}) {
  const correct =
    selectedAnswer ===
    correctAnswer;

  return (
    <motion.div
      initial={{
        opacity:
          0,
        y:
          8,
      }}
      animate={{
        opacity:
          1,
        y:
          0,
      }}
      className={`mt-6 rounded-xl border p-4 font-terminal text-xs font-bold leading-6 ${
        correct
          ? "border-[#38d890]/25 bg-[#38d890]/7 text-[#38d890]"
          : "border-[#ffbd59]/25 bg-[#ffbd59]/7 text-[#ffbd59]"
      }`}
    >
      {correct
        ? "> answer_validated: correct"
        : selectedAnswer
          ? `> answer_rejected: correct value is "${correctAnswer}"`
          : `> timer_expired: correct value is "${correctAnswer}"`}
    </motion.div>
  );
}

/* =========================================================
   RESULT
========================================================= */

function QuizResult({
  answers,
  totalQuestions,
  bestPercentage,
  newPersonalBest,
  selectedDifficulty,
  quiz,
  quizMode,
  earnedXp,
  dailyBonusXp,
  achievementBonusXp,
  categoryMastery,
  updatedPlayerProfile,
  newlyUnlockedAchievements,
  showReview,
  setShowReview,
  restartQuiz,
  practiceMistakes,
  goHome,
  startQuiz,
  levelUpOpen,
  setLevelUpOpen,
  previousPlayerLevel,
  
}) {
  /* =======================================================
     SCORE
  ======================================================= */

  const correctAnswers =
    answers.filter(
      (answer) =>
        answer.isCorrect,
    ).length;

  const incorrectAnswers =
    answers.filter(
      (answer) =>
        answer.selectedAnswer &&
        !answer.isCorrect,
    ).length;

  const unansweredQuestions =
    Math.max(
      totalQuestions -
        correctAnswers -
        incorrectAnswers,
      0,
    );

  const percentage =
    totalQuestions > 0
      ? Math.round(
          (correctAnswers /
            totalQuestions) *
            100,
        )
      : 0;

  const result =
    getResultStatus(
      percentage,
    );

  /* =======================================================
     TOTAL XP
  ======================================================= */

  const totalXpEarned =
    (Number(
      earnedXp,
    ) || 0) +
    (Number(
      dailyBonusXp,
    ) || 0) +
    (Number(
      achievementBonusXp,
    ) || 0);

  /* =======================================================
     NEXT CHALLENGE
  ======================================================= */

  const nextQuiz =
    useMemo(() => {
      if (
        !Array.isArray(
          quizLibrary,
        ) ||
        quizLibrary.length ===
          0
      ) {
        return null;
      }

      const currentIndex =
        quizLibrary.findIndex(
          (item) =>
            item.category ===
            quiz.category,
        );

      if (
        currentIndex ===
        -1
      ) {
        return quizLibrary[0];
      }

      const nextIndex =
        (currentIndex +
          1) %
        quizLibrary.length;

      return (
        quizLibrary[
          nextIndex
        ] || null
      );
    }, [
      quiz.category,
    ]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050703] px-4 py-16 text-white sm:px-7">
      {/* ===================================================
          CONFETTI
      =================================================== */}

      {percentage >=
        60 && (
        <Confetti
          recycle={
            false
          }
          numberOfPieces={
            percentage ===
            100
              ? 400
              : 220
          }
          gravity={
            0.15
          }
        />
      )}

      {/* Background */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(141,251,86,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(141,251,86,0.025)_1px,transparent_1px)] bg-[size:44px_44px]" />

        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-[#8dfb56]/7 blur-[140px]" />

        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-[#65d8ff]/7 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-5xl">
        {/* =================================================
            MAIN RESULT
        ================================================= */}

        <motion.section
          initial={{
            opacity:
              0,
            y:
              30,
            scale:
              0.96,
          }}
          animate={{
            opacity:
              1,
            y:
              0,
            scale:
              1,
          }}
          className="terminal-panel relative overflow-hidden rounded-2xl"
        >
          <div className="noise-layer" />
          <div className="scan-line" />

          {/* Window header */}

          <div className="relative flex flex-col gap-4 border-b border-[#8dfb56]/15 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ff675f]" />

                <span className="h-3 w-3 rounded-full bg-[#ffbd45]" />

                <span className="h-3 w-3 rounded-full bg-[#38d890]" />
              </div>

              <span className="h-5 w-px bg-white/10" />

              <p className="flex items-center gap-2 font-terminal text-xs font-black uppercase tracking-[0.14em] text-[#8dfb56]">
                <FaTerminal />

                result_report.json
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {newPersonalBest && (
                <span className="rounded-lg border border-[#ffbd59]/30 bg-[#ffbd59]/8 px-3 py-1.5 font-terminal text-[9px] font-black uppercase tracking-[0.1em] text-[#ffbd59]">
                  ★ New Personal Best
                </span>
              )}

              <span
                className="rounded-lg border px-3 py-1.5 font-terminal text-[9px] font-black uppercase tracking-[0.1em]"
                style={{
                  borderColor:
                    `${result.accent}40`,

                  backgroundColor:
                    `${result.accent}12`,

                  color:
                    result.accent,
                }}
              >
                {
                  result.label
                }
              </span>
            </div>
          </div>

          {/* =================================================
              MAIN SCORE
          ================================================= */}

          <div className="relative p-6 text-center sm:p-9">
            <div
              className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border text-3xl"
              style={{
                borderColor:
                  `${result.accent}45`,

                backgroundColor:
                  `${result.accent}12`,

                color:
                  result.accent,
              }}
            >
              <FaTrophy />
            </div>

            <p className="mt-7 font-terminal text-[10px] font-black uppercase tracking-[0.18em] text-[#8dfb56]">
              &gt; session_compiled
            </p>

            <h1 className="mt-3 text-4xl font-black sm:text-5xl">
              {
                result.title
              }
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
              You completed the{" "}
              <span className="font-black text-white">
                {
                  selectedDifficulty
                }
              </span>{" "}
              {
                quiz.category
              }{" "}
              {quizMode ===
              "daily"
                ? "daily mission."
                : "quiz session."}
            </p>

            {/* Score circle */}

            <div className="mx-auto mt-8 flex h-44 w-44 items-center justify-center rounded-full border-8 border-white/5">
              <div className="text-center">
                <p
                  className="font-terminal text-4xl font-black"
                  style={{
                    color:
                      result.accent,
                  }}
                >
                  {
                    percentage
                  }
                  %
                </p>

                <p className="mt-2 font-terminal text-[9px] font-black uppercase tracking-[0.1em] text-slate-500">
                  accuracy
                </p>

                <p className="mt-2 text-xs font-black text-white">
                  {
                    correctAnswers
                  }
                  /
                  {
                    totalQuestions
                  }
                </p>
              </div>
            </div>

            {/* =================================================
                RESULT METRICS
            ================================================= */}

            <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
              <ResultMetric
                label="Correct"
                value={
                  correctAnswers
                }
                accent="#38d890"
              />

              <ResultMetric
                label="Incorrect"
                value={
                  incorrectAnswers
                }
                accent="#ff817a"
              />

              <ResultMetric
                label="Skipped"
                value={
                  unansweredQuestions
                }
                accent="#ffbd59"
              />

              <ResultMetric
                label="Personal Best"
                value={`${bestPercentage}%`}
                accent="#65d8ff"
              />
            </div>

            {/* =================================================
                XP
            ================================================= */}

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <RewardCard
                icon={
                  FaBolt
                }
                value={`+${earnedXp} XP`}
                label="Quiz XP"
                accent="#8dfb56"
              />

              <RewardCard
                icon={
                  FaFire
                }
                value={`${updatedPlayerProfile?.streak || 0}d`}
                label="Current Streak"
                accent="#ffad55"
              />

              <RewardCard
                icon={
                  FaStar
                }
                value={`+${dailyBonusXp} XP`}
                label="Daily Bonus"
                accent="#ffbd59"
              />

              <RewardCard
                icon={
                  FaTrophy
                }
                value={`+${achievementBonusXp} XP`}
                label="Badge Bonus"
                accent="#65d8ff"
              />
            </div>

            {/* Total XP */}

            <div className="mt-3 rounded-xl border border-[#8dfb56]/20 bg-[#8dfb56]/5 p-4">
              <p className="font-terminal text-[9px] font-black uppercase tracking-[0.12em] text-slate-500">
                total_session_reward
              </p>

              <p className="mt-2 font-terminal text-2xl font-black text-[#8dfb56]">
                +
                {
                  totalXpEarned
                }{" "}
                XP
              </p>
            </div>

            {/* =================================================
                PROFILE PROGRESS
            ================================================= */}

            {updatedPlayerProfile && (
              <PlayerProgress
                profile={
                  updatedPlayerProfile
                }
              />
            )}

            {/* =================================================
                MASTERY
            ================================================= */}

            {categoryMastery && (
              <MasteryProgress
                category={
                  quiz.category
                }
                mastery={
                  categoryMastery
                }
              />
            )}

            {/* =================================================
                NEW ACHIEVEMENTS
            ================================================= */}

            {newlyUnlockedAchievements.length >
              0 && (
              <UnlockedAchievements
                achievements={
                  newlyUnlockedAchievements
                }
              />
            )}

            {/* =================================================
                NEXT CHALLENGE
            ================================================= */}

            {quizMode !==
              "daily" &&
              nextQuiz && (
                <div className="mt-6 rounded-xl border border-[#65d8ff]/20 bg-[#65d8ff]/5 p-5 text-left">
                  <p className="font-terminal text-[9px] font-black uppercase tracking-[0.14em] text-[#65d8ff]">
                    &gt; next_challenge
                  </p>

                  <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-lg font-black">
                        {
                          nextQuiz.category
                        }
                      </h3>

                      <p className="mt-2 max-w-xl text-xs leading-6 text-slate-500">
                        {nextQuiz.description ||
                          "Continue your frontend learning journey with the next challenge."}
                      </p>
                    </div>

                    {typeof startQuiz ===
                      "function" && (
                      <motion.button
                        type="button"
                        onClick={() =>
                          startQuiz(
                            nextQuiz,
                          )
                        }
                        whileHover={{
                          x: 3,
                        }}
                        whileTap={{
                          scale:
                            0.97,
                        }}
                        className="flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#65d8ff]/30 bg-[#65d8ff]/8 px-5 py-3 font-terminal text-[10px] font-black uppercase tracking-[0.08em] text-[#65d8ff]"
                      >
                        Next Challenge

                        <FaArrowRight />
                      </motion.button>
                    )}
                  </div>
                </div>
              )}

            {/* =================================================
                ACTIONS
            ================================================= */}

            <div
              className={`mt-8 grid gap-3 ${
                quizMode ===
                "daily"
                  ? "sm:grid-cols-2"
                  : "sm:grid-cols-3"
              }`}
            >
              {quizMode !==
                "daily" && (
                <button
                  type="button"
                  onClick={
                    restartQuiz
                  }
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#8dfb56]/35 bg-[#8dfb56]/8 px-5 py-4 font-terminal text-xs font-black uppercase tracking-[0.08em] text-[#8dfb56]"
                >
                  <FaRedo />

                  Retry
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  setShowReview(
                    (
                      previous,
                    ) =>
                      !previous,
                  )
                }
                className="rounded-xl border border-[#65d8ff]/30 bg-[#65d8ff]/7 px-5 py-4 font-terminal text-xs font-black uppercase tracking-[0.08em] text-[#65d8ff]"
              >
                {showReview
                  ? "Hide review"
                  : "Review answers"}
              </button>

              <button
                type="button"
                onClick={
                  goHome
                }
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-4 font-terminal text-xs font-black uppercase tracking-[0.08em] text-slate-300"
              >
                <FaHome />

                Home
              </button>
            </div>
          </div>
        </motion.section>

        {/* =================================================
            ANSWER REVIEW
        ================================================= */}

        <AnimatePresence>
          {showReview && (
            <motion.section
              initial={{
                opacity:
                  0,
                y:
                  24,
              }}
              animate={{
                opacity:
                  1,
                y:
                  0,
              }}
              exit={{
                opacity:
                  0,
                y:
                  20,
              }}
              className="terminal-panel mt-7 rounded-2xl p-5 sm:p-7"
            >
              <AnswerReview
  answers={
    answers
  }

  onPracticeMistakes={
    quizMode !== "daily"
      ? practiceMistakes
      : undefined
  }
              />
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      {/* ===================================================
          LEVEL UP
      =================================================== */}

      <LevelUpOverlay
        open={
          levelUpOpen
        }
        level={
          updatedPlayerProfile?.level ||
          previousPlayerLevel ||
          1
        }
        totalXp={
          updatedPlayerProfile?.xp ||
          0
        }
        onClose={() =>
          setLevelUpOpen(
            false,
          )
        }
      />
    </div>
  );
}

/* =========================================================
   RESULT METRIC
========================================================= */

function ResultMetric({
  label,
  value,
  accent,
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
      <p
        className="font-terminal text-2xl font-black"
        style={{
          color:
            accent,
        }}
      >
        {value}
      </p>

      <p className="mt-2 font-terminal text-[9px] font-black uppercase tracking-[0.1em] text-slate-600">
        {label}
      </p>
    </div>
  );
}

/* =========================================================
   REWARD
========================================================= */

function RewardCard({
  icon: Icon,
  value,
  label,
  accent,
  className = "",
}) {
  return (
    <div
      className={`flex items-center justify-center gap-3 rounded-xl border bg-white/[0.025] px-4 py-4 ${className}`}
      style={{
        borderColor:
          `${accent}35`,
      }}
    >
      <Icon
        className="shrink-0"
        style={{
          color:
            accent,
        }}
      />

      <div className="min-w-0 text-left">
        <p
          className="font-terminal text-base font-black"
          style={{
            color:
              accent,
          }}
        >
          {value}
        </p>

        <p className="mt-1 font-terminal text-[8px] font-black uppercase tracking-[0.1em] text-slate-600">
          {label}
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   PLAYER PROGRESS
========================================================= */

function PlayerProgress({
  profile,
}) {
  const totalXp =
    Number(
      profile?.xp,
    ) || 0;

  const level =
    Number(
      profile?.level,
    ) || 1;

  const currentXp =
    totalXp %
    100;

  const remaining =
    currentXp === 0 &&
    totalXp > 0
      ? 100
      : 100 -
        currentXp;

  return (
    <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.025] p-5 text-left">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-terminal text-[9px] font-black uppercase tracking-[0.12em] text-slate-600">
            player_progress
          </p>

          <p className="mt-2 text-lg font-black">
            Level{" "}
            {level}
          </p>
        </div>

        <span className="font-terminal text-xs font-black text-[#8dfb56]">
          {totalXp} total XP
        </span>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-sm bg-white/5">
        <motion.div
          initial={{
            width: 0,
          }}
          animate={{
            width:
              `${currentXp}%`,
          }}
          transition={{
            duration:
              0.7,
          }}
          className="h-full bg-[#8dfb56]"
        />
      </div>

      <p className="mt-3 text-xs text-slate-500">
        {remaining} XP until
        the next level.
      </p>
    </div>
  );
}

/* =========================================================
   MASTERY
========================================================= */

function MasteryProgress({
  category,
  mastery,
}) {
  const progress =
    Number(
      mastery?.progress,
    ) || 0;

  return (
    <div className="mt-5 rounded-xl border border-[#65d8ff]/20 bg-[#65d8ff]/5 p-5 text-left">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-terminal text-[9px] font-black uppercase tracking-[0.14em] text-[#65d8ff]">
            &gt; category_mastery
          </p>

          <h3 className="mt-2 text-lg font-black">
            {category}
          </h3>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#65d8ff]/10 text-[#65d8ff]">
          <FaMedal />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="font-terminal text-[9px] font-black uppercase tracking-wider text-slate-500">
          Mastery
        </span>

        <span className="font-terminal text-xs font-black text-[#65d8ff]">
          {progress}%
        </span>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-sm bg-white/5">
        <motion.div
          initial={{
            width:
              0,
          }}
          animate={{
            width:
              `${progress}%`,
          }}
          transition={{
            duration:
              0.75,
          }}
          className="h-full bg-[#65d8ff]"
        />
      </div>

      <p className="mt-3 text-xs leading-5 text-slate-500">
        {mastery?.unlocked
          ? `${category} Master badge unlocked.`
          : `Reach 80% accuracy to unlock the ${category} Master badge.`}
      </p>
    </div>
  );
}

/* =========================================================
   NEW ACHIEVEMENTS
========================================================= */

function UnlockedAchievements({
  achievements,
}) {
  return (
    <div className="mt-5 rounded-xl border border-[#ffbd59]/25 bg-[#ffbd59]/6 p-5 text-left">
      <p className="font-terminal text-[10px] font-black uppercase tracking-[0.14em] text-[#ffbd59]">
        &gt; badge_unlocked
      </p>

      <h3 className="mt-2 text-lg font-black">
        New achievements
      </h3>

      <div className="mt-4 space-y-3">
        {achievements.map(
          (
            achievement,
          ) => {
            const Icon =
              achievementIcons[
                achievement.icon
              ] ||
              FaMedal;

            return (
              <div
                key={
                  achievement.id
                }
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 p-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ffbd59]/10">
                  <Icon className="text-[#ffbd59]" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-black">
                    {
                      achievement.title
                    }
                  </p>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {
                      achievement.description
                    }
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <p className="font-terminal text-[9px] font-black uppercase text-[#ffbd59]">
                    Unlocked
                  </p>

                  <p className="mt-1 text-[9px] text-slate-500">
                    +
                    {achievement.reward ||
                      0}{" "}
                    XP
                  </p>
                </div>
              </div>
            );
          },
        )}
      </div>
    </div>
  );
}

/* =========================================================
   EMPTY QUIZ
========================================================= */

function EmptyQuizState({
  goHome,
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050703] px-5 text-white">
      <div className="terminal-panel w-full max-w-md rounded-2xl p-8 text-center">
        <FaCode className="mx-auto text-3xl text-[#8dfb56]" />

        <p className="mt-5 font-terminal text-xs font-black uppercase tracking-[0.14em] text-[#8dfb56]">
          questions_not_found
        </p>

        <h1 className="mt-3 text-3xl font-black">
          No questions available
        </h1>

        <p className="mt-3 text-sm leading-7 text-slate-400">
          No questions match the
          current quiz
          configuration.
        </p>

        <button
          type="button"
          onClick={
            goHome
          }
          className="mt-6 rounded-xl bg-[#8dfb56] px-6 py-3.5 font-terminal text-xs font-black uppercase tracking-[0.08em] text-[#091206]"
        >
          Return home
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   RESULT STATUS
========================================================= */

function getResultStatus(
  percentage,
) {
  if (
    percentage ===
    100
  ) {
    return {
      title:
        "Perfect compilation",

      label:
        "Perfect",

      accent:
        "#8dfb56",
    };
  }

  if (
    percentage >=
    80
  ) {
    return {
      title:
        "Excellent execution",

      label:
        "Excellent",

      accent:
        "#8dfb56",
    };
  }

  if (
    percentage >=
    60
  ) {
    return {
      title:
        "Session passed",

      label:
        "Passed",

      accent:
        "#65d8ff",
    };
  }

  if (
    percentage >=
    40
  ) {
    return {
      title:
        "More practice required",

      label:
        "Practice",

      accent:
        "#ffbd59",
    };
  }

  return {
    title:
      "Session failed",

    label:
      "Retry",

    accent:
      "#ff817a",
  };
}

export default Quiz;