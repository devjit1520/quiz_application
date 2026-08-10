import {
  useMemo,
  useState,
} from "react";

import {
  motion,
} from "framer-motion";

import {
  FiActivity,
  FiArrowRight,
  FiBookOpen,
  FiClock,
  FiCode,
  FiFilter,
  FiGitBranch,
  FiLayers,
  FiPlay,
  FiRefreshCw,
  FiSearch,
  FiSliders,
  FiTarget,
  FiZap,
} from "react-icons/fi";

import Quiz from "./Quiz";

import {
  questions,
} from "../data/questions";

import {
  buildQuizConfig,
  getAvailableQuestionCount,
} from "../utils/quizEngine";

/* =========================================================
   CATEGORY GROUPS
========================================================= */

const categoryFilters = [
  "All",
  "Web Core",
  "JavaScript",
  "React",
  "Tools",
  "Interview",
];

/* =========================================================
   DIFFICULTY OPTIONS
========================================================= */

const difficultyOptions = [
  "Mixed",
  "Easy",
  "Medium",
  "Hard",
];

/* =========================================================
   QUESTION COUNTS
========================================================= */

const questionCountOptions = [
  5,
  8,
  10,
  "All",
];

/* =========================================================
   CATEGORY INFORMATION
========================================================= */

const categoryMeta = {
  JavaScript: {
    group: "JavaScript",
    icon: FiCode,
    label: "JS",
  },

  "JavaScript ES6+": {
    group: "JavaScript",
    icon: FiZap,
    label: "ES6+",
  },

  HTML: {
    group: "Web Core",
    icon: FiLayers,
    label: "HTML",
  },

  CSS: {
    group: "Web Core",
    icon: FiLayers,
    label: "CSS",
  },

  React: {
    group: "React",
    icon: FiActivity,
    label: "REACT",
  },

  "React Hooks": {
    group: "React",
    icon: FiRefreshCw,
    label: "HOOKS",
  },

  "Tailwind CSS": {
    group: "Tools",
    icon: FiLayers,
    label: "TW",
  },

  "DOM & Browser": {
    group: "Web Core",
    icon: FiCode,
    label: "DOM",
  },

  "Async JavaScript": {
    group: "JavaScript",
    icon: FiZap,
    label: "ASYNC",
  },

  "REST API": {
    group: "Tools",
    icon: FiActivity,
    label: "API",
  },

  "Git & GitHub": {
    group: "Tools",
    icon: FiGitBranch,
    label: "GIT",
  },

  "Frontend Interview": {
    group: "Interview",
    icon: FiTarget,
    label: "INT",
  },
};

/* =========================================================
   GET CATEGORY META
========================================================= */

function getCategoryMeta(
  category
) {
  return (
    categoryMeta[category] || {
      group: "Other",
      icon: FiBookOpen,
      label: "QUIZ",
    }
  );
}

/* =========================================================
   GET DIFFICULTY COUNT
========================================================= */

function getDifficultyCount(
  quiz,
  difficulty
) {
  if (
    !Array.isArray(
      quiz?.questions
    )
  ) {
    return 0;
  }

  if (
    difficulty === "Mixed"
  ) {
    return quiz.questions.length;
  }

  return quiz.questions.filter(
    (question) =>
      question.difficulty ===
      difficulty
  ).length;
}

/* =========================================================
   ESTIMATE XP
========================================================= */

function getEstimatedXp(
  questionCount,
  difficulty
) {
  const xpTable = {
    Mixed: 18,
    Easy: 10,
    Medium: 15,
    Hard: 22,
  };

  return (
    Number(questionCount || 0) *
    (xpTable[difficulty] ||
      xpTable.Mixed)
  );
}

/* =========================================================
   ESTIMATE TIME
========================================================= */

function getEstimatedMinutes(
  questionCount
) {
  const seconds =
    Number(questionCount || 0) *
    25;

  return Math.max(
    1,
    Math.ceil(seconds / 60)
  );
}

/* =========================================================
   QUIZ CARD
========================================================= */

function QuizCard({
  quiz,
  index,
  difficulty,
  questionCount,
  onLaunch,
}) {
  const meta =
    getCategoryMeta(
      quiz.category
    );

  const Icon = meta.icon;

  const availableCount =
    getDifficultyCount(
      quiz,
      difficulty
    );

  const finalCount =
    questionCount === "All"
      ? availableCount
      : Math.min(
          Number(questionCount),
          availableCount
        );

  const xp =
    getEstimatedXp(
      finalCount,
      difficulty
    );

  const minutes =
    getEstimatedMinutes(
      finalCount
    );

  const easyCount =
    getDifficultyCount(
      quiz,
      "Easy"
    );

  const mediumCount =
    getDifficultyCount(
      quiz,
      "Medium"
    );

  const hardCount =
    getDifficultyCount(
      quiz,
      "Hard"
    );

  const unavailable =
    availableCount === 0;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 18,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.3,
        delay: Math.min(
          index * 0.04,
          0.3
        ),
      }}
      whileHover={{
        y: -4,
      }}
      className="
        group
        relative
        flex
        min-h-full
        flex-col
        overflow-hidden
        rounded-[24px]
        border
        border-slate-200
        bg-white
        p-5
        shadow-sm
        transition-all
        duration-300
        hover:border-emerald-500/40
        hover:shadow-xl
        hover:shadow-emerald-500/[0.05]

        dark:border-white/[0.08]
        dark:bg-[#0a0e0b]
        dark:shadow-none

        sm:p-6
      "
    >
      {/* Top line */}

      <div
        className="
          absolute
          left-0
          top-0
          h-[2px]
          w-0
          bg-emerald-400
          transition-all
          duration-500
          group-hover:w-full
        "
      />

      {/* Header */}

      <div
        className="
          flex
          items-start
          justify-between
          gap-4
        "
      >
        <div
          className="
            flex
            min-w-0
            items-center
            gap-3
          "
        >
          <div
            className="
              flex
              h-12
              w-12
              shrink-0
              items-center
              justify-center
              rounded-2xl
              border
              border-emerald-500/15
              bg-emerald-500/10
              text-emerald-600
              dark:text-emerald-300
            "
          >
            <Icon size={21} />
          </div>

          <div className="min-w-0">
            <p
              className="
                text-[10px]
                font-black
                uppercase
                tracking-[0.17em]
                text-emerald-600
                dark:text-emerald-300
              "
            >
              {meta.label}
              {" / "}
              Challenge
            </p>

            <h2
              className="
                mt-1
                truncate
                text-lg
                font-black
                text-slate-950
                dark:text-white
              "
            >
              {quiz.category}
            </h2>
          </div>
        </div>

        <span
          className="
            shrink-0
            rounded-full
            border
            border-emerald-500/20
            bg-emerald-500/[0.07]
            px-2.5
            py-1.5
            text-[9px]
            font-black
            uppercase
            tracking-wider
            text-emerald-600
            dark:text-emerald-300
          "
        >
          Ready
        </span>
      </div>

      {/* Description */}

      <p
        className="
          mt-5
          min-h-[72px]
          text-sm
          leading-6
          text-slate-500
          dark:text-slate-400
        "
      >
        {quiz.description}
      </p>

      {/* Difficulty breakdown */}

      <div
        className="
          mt-5
          grid
          grid-cols-3
          gap-2
        "
      >
        <div
          className="
            rounded-xl
            bg-emerald-500/[0.07]
            p-3
            text-center
          "
        >
          <p
            className="
              text-base
              font-black
              text-emerald-600
              dark:text-emerald-300
            "
          >
            {easyCount}
          </p>

          <p
            className="
              mt-1
              text-[9px]
              font-black
              uppercase
              tracking-wider
              text-slate-400
            "
          >
            Easy
          </p>
        </div>

        <div
          className="
            rounded-xl
            bg-amber-500/[0.07]
            p-3
            text-center
          "
        >
          <p
            className="
              text-base
              font-black
              text-amber-600
              dark:text-amber-300
            "
          >
            {mediumCount}
          </p>

          <p
            className="
              mt-1
              text-[9px]
              font-black
              uppercase
              tracking-wider
              text-slate-400
            "
          >
            Medium
          </p>
        </div>

        <div
          className="
            rounded-xl
            bg-rose-500/[0.07]
            p-3
            text-center
          "
        >
          <p
            className="
              text-base
              font-black
              text-rose-600
              dark:text-rose-300
            "
          >
            {hardCount}
          </p>

          <p
            className="
              mt-1
              text-[9px]
              font-black
              uppercase
              tracking-wider
              text-slate-400
            "
          >
            Hard
          </p>
        </div>
      </div>

      {/* Information */}

      <div
        className="
          mt-5
          grid
          grid-cols-3
          gap-2
        "
      >
        <div
          className="
            rounded-xl
            border
            border-slate-200
            bg-slate-50
            p-3
            dark:border-white/[0.06]
            dark:bg-white/[0.025]
          "
        >
          <FiBookOpen
            size={14}
            className="text-slate-400"
          />

          <p
            className="
              mt-2
              text-sm
              font-black
              text-slate-900
              dark:text-white
            "
          >
            {finalCount}
          </p>

          <p
            className="
              text-[9px]
              font-bold
              uppercase
              text-slate-400
            "
          >
            Questions
          </p>
        </div>

        <div
          className="
            rounded-xl
            border
            border-slate-200
            bg-slate-50
            p-3
            dark:border-white/[0.06]
            dark:bg-white/[0.025]
          "
        >
          <FiClock
            size={14}
            className="text-slate-400"
          />

          <p
            className="
              mt-2
              text-sm
              font-black
              text-slate-900
              dark:text-white
            "
          >
            ~{minutes}m
          </p>

          <p
            className="
              text-[9px]
              font-bold
              uppercase
              text-slate-400
            "
          >
            Time
          </p>
        </div>

        <div
          className="
            rounded-xl
            border
            border-emerald-500/15
            bg-emerald-500/[0.05]
            p-3
          "
        >
          <FiZap
            size={14}
            className="
              text-emerald-500
            "
          />

          <p
            className="
              mt-2
              text-sm
              font-black
              text-emerald-600
              dark:text-emerald-300
            "
          >
            +{xp}
          </p>

          <p
            className="
              text-[9px]
              font-bold
              uppercase
              text-slate-400
            "
          >
            Max XP
          </p>
        </div>
      </div>

      {/* Selected configuration */}

      <div
        className="
          mt-5
          flex
          flex-wrap
          gap-2
        "
      >
        <span
          className="
            rounded-lg
            border
            border-slate-200
            bg-slate-50
            px-2.5
            py-1.5
            text-[10px]
            font-bold
            text-slate-500

            dark:border-white/[0.07]
            dark:bg-white/[0.025]
            dark:text-slate-400
          "
        >
          {difficulty}
        </span>

        <span
          className="
            rounded-lg
            border
            border-slate-200
            bg-slate-50
            px-2.5
            py-1.5
            text-[10px]
            font-bold
            text-slate-500

            dark:border-white/[0.07]
            dark:bg-white/[0.025]
            dark:text-slate-400
          "
        >
          25 sec
        </span>

        <span
          className="
            rounded-lg
            border
            border-slate-200
            bg-slate-50
            px-2.5
            py-1.5
            text-[10px]
            font-bold
            text-slate-500

            dark:border-white/[0.07]
            dark:bg-white/[0.025]
            dark:text-slate-400
          "
        >
          Shuffle ON
        </span>
      </div>

      {/* Launch */}

      <div
        className="
          mt-auto
          pt-6
        "
      >
        <button
          type="button"
          disabled={unavailable}
          onClick={() =>
            onLaunch(quiz)
          }
          className="
            flex
            min-h-12
            w-full
            items-center
            justify-between
            rounded-xl
            border
            border-emerald-500/25
            bg-emerald-500/[0.07]
            px-4
            text-sm
            font-black
            text-emerald-700
            transition

            hover:border-emerald-400
            hover:bg-emerald-500/[0.12]

            disabled:cursor-not-allowed
            disabled:opacity-40

            dark:text-emerald-300
          "
        >
          <span
            className="
              flex
              items-center
              gap-2
            "
          >
            <FiPlay />

            {unavailable
              ? "Unavailable"
              : "Launch Challenge"}
          </span>

          <FiArrowRight />
        </button>
      </div>
    </motion.article>
  );
}

/* =========================================================
   EMPTY STATE
========================================================= */

function EmptyState({
  resetFilters,
}) {
  return (
    <div
      className="
        col-span-full
        rounded-[24px]
        border
        border-dashed
        border-slate-300
        bg-white
        px-6
        py-16
        text-center

        dark:border-white/[0.08]
        dark:bg-[#0a0e0b]
      "
    >
      <FiSearch
        size={28}
        className="
          mx-auto
          text-emerald-500
        "
      />

      <h2
        className="
          mt-4
          text-xl
          font-black
          text-slate-950
          dark:text-white
        "
      >
        No quizzes found
      </h2>

      <p
        className="
          mt-2
          text-sm
          text-slate-500
          dark:text-slate-400
        "
      >
        Try another search,
        category or difficulty.
      </p>

      <button
        type="button"
        onClick={resetFilters}
        className="
          mt-5
          inline-flex
          items-center
          gap-2
          rounded-xl
          bg-emerald-500
          px-5
          py-3
          text-sm
          font-black
          text-black
        "
      >
        <FiRefreshCw />

        Reset Filters
      </button>
    </div>
  );
}

/* =========================================================
   QUIZZES
========================================================= */

function Quizzes() {
  /* =======================================================
     ACTIVE QUIZ
  ======================================================= */

  const [
    activeQuiz,
    setActiveQuiz,
  ] = useState(null);

  /* =======================================================
     FILTER STATE
  ======================================================= */

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    categoryFilter,
    setCategoryFilter,
  ] = useState("All");

  const [
    difficulty,
    setDifficulty,
  ] = useState("Mixed");

  const [
    questionCount,
    setQuestionCount,
  ] = useState(8);

  /* =======================================================
     START QUIZ
  ======================================================= */

  const handleLaunchQuiz = (
    quiz
  ) => {
    const availableQuestions =
      getAvailableQuestionCount(
        {
          category:
            quiz.category,

          difficulty,
        }
      );

    if (
      availableQuestions <= 0
    ) {
      return;
    }

    const settings =
      buildQuizConfig({
        category:
          quiz.category,

        difficulty,

        questionCount,

        timer: 25,

        timePerQuestion: 25,

        shuffleQuestions:
          true,

        shuffleOptions:
          true,

        source:
          "quiz-library",
      });

    setActiveQuiz({
      quiz,
      settings,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* =======================================================
     EXIT QUIZ
  ======================================================= */

  const handleExitQuiz = () => {
    setActiveQuiz(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* =======================================================
     OPEN EXISTING QUIZ RUNNER
  ======================================================= */

  if (activeQuiz) {
    return (
      <Quiz
        quiz={activeQuiz.quiz}
        settings={
          activeQuiz.settings
        }
        goHome={
          handleExitQuiz
        }
      />
    );
  }

  /* =======================================================
     FILTER QUIZZES
  ======================================================= */

  const filteredQuizzes =
    useMemo(() => {
      const normalizedSearch =
        search
          .trim()
          .toLowerCase();

      return questions.filter(
        (quiz) => {
          const meta =
            getCategoryMeta(
              quiz.category
            );

          const matchesSearch =
            !normalizedSearch ||
            quiz.category
              .toLowerCase()
              .includes(
                normalizedSearch
              ) ||
            quiz.description
              ?.toLowerCase()
              .includes(
                normalizedSearch
              );

          const matchesCategory =
            categoryFilter ===
              "All" ||
            meta.group ===
              categoryFilter;

          const hasQuestions =
            getDifficultyCount(
              quiz,
              difficulty
            ) > 0;

          return (
            matchesSearch &&
            matchesCategory &&
            hasQuestions
          );
        }
      );
    }, [
      search,
      categoryFilter,
      difficulty,
    ]);

  /* =======================================================
     TOTAL QUESTIONS
  ======================================================= */

  const totalQuestions =
    useMemo(() => {
      return questions.reduce(
        (total, quiz) =>
          total +
          quiz.questions.length,
        0
      );
    }, []);

  /* =======================================================
     RESET
  ======================================================= */

  const resetFilters = () => {
    setSearch("");
    setCategoryFilter("All");
    setDifficulty("Mixed");
    setQuestionCount(8);
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <main
      className="
        min-h-screen
        bg-slate-50
        text-slate-900

        dark:bg-[#050705]
        dark:text-white
      "
    >
      <div
        className="
          mx-auto
          w-full
          max-w-[1500px]
          px-4
          py-8

          sm:px-6

          lg:px-8
          lg:py-10
        "
      >
        {/* =================================================
            HERO
        ================================================= */}

        <section
          className="
            rounded-[28px]
            border
            border-slate-200
            bg-white
            p-6
            shadow-sm

            dark:border-emerald-500/[0.12]
            dark:bg-[#080c09]

            sm:p-8
            lg:p-10
          "
        >
          <div
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-emerald-500/20
              bg-emerald-500/[0.06]
              px-3
              py-2
              text-[10px]
              font-black
              uppercase
              tracking-[0.17em]
              text-emerald-600

              dark:text-emerald-300
            "
          >
            <span
              className="
                h-2
                w-2
                rounded-full
                bg-emerald-400
              "
            />

            Challenge Library Online
          </div>

          <p
            className="
              mt-6
              font-mono
              text-xs
              font-bold
              uppercase
              tracking-[0.15em]
              text-emerald-600

              dark:text-emerald-300
            "
          >
            &gt;_ QUIZMASTER /
            QUIZZES
          </p>

          <h1
            className="
              mt-3
              max-w-4xl
              text-3xl
              font-black
              tracking-[-0.04em]
              text-slate-950

              dark:text-white

              sm:text-4xl
              lg:text-5xl
            "
          >
            Choose your next{" "}
            <span
              className="
                text-emerald-600
                dark:text-emerald-300
              "
            >
              frontend challenge.
            </span>
          </h1>

          <p
            className="
              mt-4
              max-w-2xl
              text-sm
              leading-7
              text-slate-500

              dark:text-slate-400
            "
          >
            Select a topic,
            difficulty and question
            count, then launch the
            challenge directly inside
            QuizMaster.
          </p>

          {/* Stats */}

          <div
            className="
              mt-8
              grid
              gap-3

              sm:grid-cols-3
            "
          >
            <div
              className="
                rounded-2xl
                border
                border-slate-200
                bg-slate-50
                p-4

                dark:border-white/[0.07]
                dark:bg-white/[0.025]
              "
            >
              <FiLayers
                className="
                  text-emerald-500
                "
              />

              <p
                className="
                  mt-3
                  text-2xl
                  font-black
                "
              >
                {questions.length}
              </p>

              <p
                className="
                  text-xs
                  text-slate-400
                "
              >
                Quiz Topics
              </p>
            </div>

            <div
              className="
                rounded-2xl
                border
                border-slate-200
                bg-slate-50
                p-4

                dark:border-white/[0.07]
                dark:bg-white/[0.025]
              "
            >
              <FiBookOpen
                className="
                  text-emerald-500
                "
              />

              <p
                className="
                  mt-3
                  text-2xl
                  font-black
                "
              >
                {totalQuestions}
              </p>

              <p
                className="
                  text-xs
                  text-slate-400
                "
              >
                Questions
              </p>
            </div>

            <div
              className="
                rounded-2xl
                border
                border-slate-200
                bg-slate-50
                p-4

                dark:border-white/[0.07]
                dark:bg-white/[0.025]
              "
            >
              <FiZap
                className="
                  text-emerald-500
                "
              />

              <p
                className="
                  mt-3
                  text-2xl
                  font-black
                "
              >
                XP
              </p>

              <p
                className="
                  text-xs
                  text-slate-400
                "
              >
                Rewards Active
              </p>
            </div>
          </div>
        </section>

        {/* =================================================
            SEARCH
        ================================================= */}

        <section
          className="
            mt-6
            rounded-[24px]
            border
            border-slate-200
            bg-white
            p-4

            dark:border-white/[0.07]
            dark:bg-[#080c09]

            sm:p-5
          "
        >
          <div className="relative">
            <FiSearch
              className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-slate-400
              "
            />

            <input
              type="search"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search JavaScript, React, API, Git..."
              className="
                min-h-12
                w-full
                rounded-xl
                border
                border-slate-200
                bg-slate-50
                pl-11
                pr-4
                text-sm
                font-semibold
                outline-none

                focus:border-emerald-500

                dark:border-white/[0.07]
                dark:bg-white/[0.03]
                dark:text-white
              "
            />
          </div>

          {/* Category */}

          <div
            className="
              mt-5
              border-t
              border-slate-200
              pt-5

              dark:border-white/[0.06]
            "
          >
            <p
              className="
                flex
                items-center
                gap-2
                text-[10px]
                font-black
                uppercase
                tracking-wider
                text-slate-400
              "
            >
              <FiFilter />

              Category
            </p>

            <div
              className="
                mt-3
                flex
                gap-2
                overflow-x-auto
                pb-1
              "
            >
              {categoryFilters.map(
                (item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() =>
                      setCategoryFilter(
                        item
                      )
                    }
                    className={`
                      min-h-10
                      shrink-0
                      rounded-xl
                      border
                      px-4
                      text-xs
                      font-black
                      transition

                      ${
                        categoryFilter ===
                        item
                          ? `
                            border-emerald-500
                            bg-emerald-500
                            text-black
                          `
                          : `
                            border-slate-200
                            bg-slate-50
                            text-slate-500

                            dark:border-white/[0.07]
                            dark:bg-white/[0.025]
                            dark:text-slate-400
                          `
                      }
                    `}
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Difficulty and count */}

          <div
            className="
              mt-5
              grid
              gap-5
              border-t
              border-slate-200
              pt-5

              dark:border-white/[0.06]

              lg:grid-cols-2
            "
          >
            <div>
              <p
                className="
                  flex
                  items-center
                  gap-2
                  text-[10px]
                  font-black
                  uppercase
                  tracking-wider
                  text-slate-400
                "
              >
                <FiSliders />

                Difficulty
              </p>

              <div
                className="
                  mt-3
                  grid
                  grid-cols-4
                  gap-2
                "
              >
                {difficultyOptions.map(
                  (item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() =>
                        setDifficulty(
                          item
                        )
                      }
                      className={`
                        min-h-10
                        rounded-xl
                        border
                        text-xs
                        font-black

                        ${
                          difficulty ===
                          item
                            ? `
                              border-emerald-500/40
                              bg-emerald-500/10
                              text-emerald-600

                              dark:text-emerald-300
                            `
                            : `
                              border-slate-200
                              bg-slate-50
                              text-slate-500

                              dark:border-white/[0.07]
                              dark:bg-white/[0.025]
                              dark:text-slate-400
                            `
                        }
                      `}
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </div>

            <div>
              <p
                className="
                  flex
                  items-center
                  gap-2
                  text-[10px]
                  font-black
                  uppercase
                  tracking-wider
                  text-slate-400
                "
              >
                <FiBookOpen />

                Question Count
              </p>

              <div
                className="
                  mt-3
                  grid
                  grid-cols-4
                  gap-2
                "
              >
                {questionCountOptions.map(
                  (item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() =>
                        setQuestionCount(
                          item
                        )
                      }
                      className={`
                        min-h-10
                        rounded-xl
                        border
                        text-xs
                        font-black

                        ${
                          questionCount ===
                          item
                            ? `
                              border-emerald-500/40
                              bg-emerald-500/10
                              text-emerald-600

                              dark:text-emerald-300
                            `
                            : `
                              border-slate-200
                              bg-slate-50
                              text-slate-500

                              dark:border-white/[0.07]
                              dark:bg-white/[0.025]
                              dark:text-slate-400
                            `
                        }
                      `}
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* =================================================
            RESULT COUNT
        ================================================= */}

        <div
          className="
            mt-7
            flex
            items-center
            justify-between
            gap-4
          "
        >
          <div>
            <p
              className="
                font-mono
                text-[10px]
                font-bold
                uppercase
                tracking-wider
                text-emerald-600

                dark:text-emerald-300
              "
            >
              &gt; available_challenges
            </p>

            <h2
              className="
                mt-1
                text-xl
                font-black
              "
            >
              {filteredQuizzes.length}{" "}
              {filteredQuizzes.length ===
              1
                ? "quiz"
                : "quizzes"}{" "}
              ready
            </h2>
          </div>
        </div>

        {/* =================================================
            CARDS
        ================================================= */}

        <section
          className="
            mt-5
            grid
            gap-5

            md:grid-cols-2

            xl:grid-cols-3
          "
        >
          {filteredQuizzes.length >
          0 ? (
            filteredQuizzes.map(
              (
                quiz,
                index
              ) => (
                <QuizCard
                  key={
                    quiz.category
                  }
                  quiz={quiz}
                  index={index}
                  difficulty={
                    difficulty
                  }
                  questionCount={
                    questionCount
                  }
                  onLaunch={
                    handleLaunchQuiz
                  }
                />
              )
            )
          ) : (
            <EmptyState
              resetFilters={
                resetFilters
              }
            />
          )}
        </section>
      </div>
    </main>
  );
}

export default Quizzes;