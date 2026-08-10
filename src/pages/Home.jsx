import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  motion,
} from "framer-motion";

import {
  FaArrowRight,
  FaCode,
  FaCss3Alt,
  FaGitAlt,
  FaHtml5,
  FaJs,
  FaReact,
  FaTrophy,
} from "react-icons/fa";

import HeroSection from "../components/home/HeroSection";

import DashboardHeader from "../components/dashboard/DashboardHeader";
import DailyChallenge from "../components/dashboard/DailyChallenge";
import QuickStats from "../components/dashboard/QuickStats";
import ContinueLearning from "../components/dashboard/ContinueLearning";
import WeeklyActivity from "../components/dashboard/WeeklyActivity";
import WeeklyGoal from "../components/dashboard/WeeklyGoal";
import CategoryPerformance from "../components/dashboard/CategoryPerformance";
import QuizCategoryAnalytics from "../components/dashboard/QuizCategoryAnalytics";

import ProfileCard from "../components/profile/ProfileCard";
import Achievements from "../components/profile/Achievements";
import EditProfileModal from "../components/profile/EditProfileModal";

import QuizHistory from "../components/quiz/QuizHistory";

import {
  questions,
} from "../data/questions";

import {
  getProfile,
  updateProfileName,
} from "../utils/profileStorage";

import {
  getQuizHistory,
} from "../utils/quizStorage";

import {
  getDailyChallengeData,
  isDailyChallengeCompleted,
} from "../utils/dailyChallengeStorage";

import {
  getCategoryAnalytics,
  getWeakestCategory,
} from "../utils/quizAnalytics";

/* =========================================================
   CATEGORY DESIGNS
========================================================= */

const categoryDesigns = {
  JavaScript: {
    icon: FaJs,

    accent: "#ffbd59",

    button:
      "border-[#ffbd59]/35 bg-[#ffbd59]/10 text-[#d88b00] dark:text-[#ffbd59]",

    iconBackground:
      "border-[#ffbd59]/30 bg-[#ffbd59]/10 text-[#d88b00] dark:text-[#ffbd59]",

    description:
      "Test variables, functions, arrays, objects, promises and modern JavaScript concepts.",
  },

  "JavaScript ES6+": {
    icon: FaJs,

    accent: "#f59e0b",

    button:
      "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300",

    iconBackground:
      "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",

    description:
      "Practice destructuring, spread syntax, modules, template literals and modern ES6+ features.",
  },

  HTML: {
    icon: FaHtml5,

    accent: "#ff8f5a",

    button:
      "border-[#ff8f5a]/35 bg-[#ff8f5a]/10 text-[#d55a22] dark:text-[#ff8f5a]",

    iconBackground:
      "border-[#ff8f5a]/30 bg-[#ff8f5a]/10 text-[#d55a22] dark:text-[#ff8f5a]",

    description:
      "Review semantic HTML, forms, accessibility, page structure and common elements.",
  },

  CSS: {
    icon: FaCss3Alt,

    accent: "#4f9dff",

    button:
      "border-blue-500/35 bg-blue-500/10 text-blue-700 dark:text-blue-300",

    iconBackground:
      "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300",

    description:
      "Practice selectors, Flexbox, Grid, responsive design, transitions and CSS fundamentals.",
  },

  React: {
    icon: FaReact,

    accent: "#65d8ff",

    button:
      "border-[#65d8ff]/35 bg-[#65d8ff]/10 text-[#168fbd] dark:text-[#65d8ff]",

    iconBackground:
      "border-[#65d8ff]/30 bg-[#65d8ff]/10 text-[#168fbd] dark:text-[#65d8ff]",

    description:
      "Challenge your understanding of JSX, components, props, state, hooks and rendering.",
  },

  "React Hooks": {
    icon: FaReact,

    accent: "#38bdf8",

    button:
      "border-sky-500/35 bg-sky-500/10 text-sky-700 dark:text-sky-300",

    iconBackground:
      "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",

    description:
      "Master useState, useEffect, useRef, useMemo, useCallback, Context and custom hooks.",
  },

  "Tailwind CSS": {
    icon: FaCode,

    accent: "#14b8a6",

    button:
      "border-teal-500/35 bg-teal-500/10 text-teal-700 dark:text-teal-300",

    iconBackground:
      "border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-300",

    description:
      "Test utility classes, responsive modifiers, layouts, spacing and Tailwind concepts.",
  },

  "DOM & Browser": {
    icon: FaCode,

    accent: "#8b5cf6",

    button:
      "border-violet-500/35 bg-violet-500/10 text-violet-700 dark:text-violet-300",

    iconBackground:
      "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300",

    description:
      "Practice DOM manipulation, browser APIs, events, propagation and browser storage.",
  },

  "Async JavaScript": {
    icon: FaJs,

    accent: "#d946ef",

    button:
      "border-fuchsia-500/35 bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300",

    iconBackground:
      "border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300",

    description:
      "Master promises, async/await, Fetch API, timers, the event loop and asynchronous logic.",
  },

  "REST API": {
    icon: FaCode,

    accent: "#10b981",

    button:
      "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",

    iconBackground:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",

    description:
      "Test HTTP methods, status codes, JSON, API requests and frontend API integration.",
  },

  "Git & GitHub": {
    icon: FaGitAlt,

    accent: "#f43f5e",

    button:
      "border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300",

    iconBackground:
      "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300",

    description:
      "Practice Git commands, commits, branches, merging, repositories and GitHub workflows.",
  },

  "Frontend Interview": {
    icon: FaTrophy,

    accent: "#84cc16",

    button:
      "border-lime-500/35 bg-lime-500/10 text-lime-700 dark:text-lime-300",

    iconBackground:
      "border-lime-500/30 bg-lime-500/10 text-lime-700 dark:text-lime-300",

    description:
      "Prepare for frontend interviews across HTML, CSS, JavaScript, React and browser concepts.",
  },
};

/* =========================================================
   FALLBACK DESIGN
========================================================= */

const defaultCategoryDesign = {
  icon: FaCode,

  accent: "#8dfb56",

  button:
    "border-[#8dfb56]/35 bg-[#8dfb56]/10 text-[#4fb728] dark:text-[#8dfb56]",

  iconBackground:
    "border-[#8dfb56]/30 bg-[#8dfb56]/10 text-[#4fb728] dark:text-[#8dfb56]",

  description:
    "Test your frontend development knowledge.",
};

/* =========================================================
   FORMAT LAST PLAYED DATE
========================================================= */

function formatLastPlayed(
  value,
) {
  if (!value) {
    return "Not played yet";
  }

  const date =
    new Date(value);

  if (
    Number.isNaN(
      date.getTime(),
    )
  ) {
    return "Previously played";
  }

  const now =
    new Date();

  const today =
    new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
    );

  const playedDay =
    new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
    );

  const difference =
    today.getTime() -
    playedDay.getTime();

  const dayDifference =
    Math.floor(
      difference /
        (1000 *
          60 *
          60 *
          24),
    );

  if (dayDifference === 0) {
    return "Today";
  }

  if (dayDifference === 1) {
    return "Yesterday";
  }

  if (
    dayDifference > 1 &&
    dayDifference <= 6
  ) {
    return `${dayDifference} days ago`;
  }

  return date.toLocaleDateString(
    undefined,
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    },
  );
}

/* =========================================================
   HOME
========================================================= */

function Home({
  startQuiz,
  startDailyChallenge,
  historyRefreshKey = 0,
}) {
  /* =======================================================
     PROFILE
  ======================================================= */

  const [
    profile,
    setProfile,
  ] = useState(() =>
    getProfile(),
  );

  /* =======================================================
     HISTORY
  ======================================================= */

  const [
    history,
    setHistory,
  ] = useState(() =>
    getQuizHistory(),
  );

  /* =======================================================
     PROFILE MODAL
  ======================================================= */

  const [
    profileModalOpen,
    setProfileModalOpen,
  ] = useState(false);

  /* =======================================================
     DAILY CHALLENGE
  ======================================================= */

  const [
    dailyChallengeCompleted,
    setDailyChallengeCompleted,
  ] = useState(() =>
    isDailyChallengeCompleted(),
  );

  const [
    dailyChallengeData,
    setDailyChallengeData,
  ] = useState(() =>
    getDailyChallengeData(),
  );

  /* =======================================================
     REFRESH
  ======================================================= */

  useEffect(() => {
    setProfile(
      getProfile(),
    );

    setHistory(
      getQuizHistory(),
    );

    setDailyChallengeCompleted(
      isDailyChallengeCompleted(),
    );

    setDailyChallengeData(
      getDailyChallengeData(),
    );
  }, [historyRefreshKey]);

  /* =======================================================
     TOTAL QUESTIONS
  ======================================================= */

  const totalQuestions =
    useMemo(() => {
      return questions.reduce(
        (
          total,
          quiz,
        ) =>
          total +
          quiz.questions.length,
        0,
      );
    }, []);

  /* =======================================================
     CATEGORY ANALYTICS
  ======================================================= */

  const categoryAnalytics =
    useMemo(() => {
      return getCategoryAnalytics(
        history,
      );
    }, [history]);

  /* =======================================================
     ANALYTICS LOOKUP
  ======================================================= */

  const analyticsByCategory =
    useMemo(() => {
      return Object.fromEntries(
        categoryAnalytics.map(
          (item) => [
            item.category,
            item,
          ],
        ),
      );
    }, [
      categoryAnalytics,
    ]);

  /* =======================================================
     RECOMMENDED PRACTICE
  ======================================================= */

  const recommendedPractice =
    useMemo(() => {
      return getWeakestCategory(
        history,
      );
    }, [history]);

  /* =======================================================
     DAILY CHALLENGE
  ======================================================= */

  const handleDailyChallenge =
    () => {
      if (
        isDailyChallengeCompleted()
      ) {
        return;
      }

      if (
        typeof startDailyChallenge !==
        "function"
      ) {
        return;
      }

      if (
        questions.length === 0
      ) {
        return;
      }

      const today =
        new Date();

      const categoryIndex =
        today.getDate() %
        questions.length;

      const selectedQuiz =
        questions[
          categoryIndex
        ] || questions[0];

      if (!selectedQuiz) {
        return;
      }

      startDailyChallenge({
        quiz: selectedQuiz,

        settings: {
          difficulty:
            "Mixed",

          questionCount:
            Math.min(
              5,
              selectedQuiz
                .questions
                .length,
            ),

          timePerQuestion:
            15,

          shuffleQuestions:
            true,

          shuffleOptions:
            true,
        },
      });
    };

  /* =======================================================
     START LEARNING
  ======================================================= */

  const handleStartLearning =
    () => {
      const firstQuiz =
        questions[0];

      if (
        firstQuiz &&
        typeof startQuiz ===
          "function"
      ) {
        startQuiz(
          firstQuiz,
        );
      }
    };

/* =======================================================
   RETRY QUIZ FROM HISTORY
======================================================= */

const handleRetryFromHistory = (
  category,
) => {
  if (
    typeof startQuiz !==
    "function"
  ) {
    return;
  }

  const normalizedCategory =
    String(category || "")
      .trim()
      .toLowerCase();

  if (!normalizedCategory) {
    return;
  }

  const selectedQuiz =
    questions.find(
      (quiz) =>
        String(
          quiz?.category || "",
        )
          .trim()
          .toLowerCase() ===
        normalizedCategory,
    );

  if (!selectedQuiz) {
    return;
  }

  startQuiz(
    selectedQuiz,
  );
};

  /* =======================================================
     START RECOMMENDED QUIZ
  ======================================================= */

  const handlePracticeRecommended =
    () => {
      if (
        !recommendedPractice ||
        typeof startQuiz !==
          "function"
      ) {
        return;
      }

      const quiz =
        questions.find(
          (item) =>
            item.category ===
            recommendedPractice.category,
        );

      if (quiz) {
        startQuiz(quiz);
      }
    };

  /* =======================================================
     VIEW DASHBOARD
  ======================================================= */

  const handleViewDashboard =
    () => {
      const dashboard =
        document.getElementById(
          "dashboard",
        );

      if (!dashboard) {
        return;
      }

      const position =
        dashboard.getBoundingClientRect()
          .top +
        window.scrollY -
        78;

      window.scrollTo({
        top: position,
        behavior: "smooth",
      });
    };

  /* =======================================================
     SAVE PROFILE
  ======================================================= */

  const handleSaveProfile = (
    name,
  ) => {
    const updatedProfile =
      updateProfileName(
        name,
      );

    setProfile(
      updatedProfile,
    );

    setProfileModalOpen(
      false,
    );
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div
      id="home"
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[var(--page-bg)]
        px-5
        pb-16
        pt-28
        text-[var(--text-primary)]
        transition-colors
        duration-300

        sm:px-8
      "
    >
      <div
        className="
          relative
          mx-auto
          max-w-7xl
        "
      >
        {/* =================================================
            HERO
        ================================================= */}

        <HeroSection
          totalCategories={
            questions.length
          }
          totalQuestions={
            totalQuestions
          }
          profile={profile}
          onStartLearning={
            handleStartLearning
          }
          onViewDashboard={
            handleViewDashboard
          }
        />

        {/* =================================================
            DASHBOARD
        ================================================= */}

        <div
          id="dashboard"
          className="
            mt-20
            scroll-mt-24
            space-y-8
          "
        >
          <SectionHeading
            eyebrow="System dashboard"
            title="Learning command center"
            description="Review your active challenge, weekly consistency, goals and performance across every quiz category."
          />

          <DashboardHeader
            profile={profile}
          />

          <QuickStats
            profile={profile}
          />

          <div
            className="
              grid
              gap-6

              lg:grid-cols-2
            "
          >
            <DailyChallenge
              completed={
                dailyChallengeCompleted
              }
              challengeData={
                dailyChallengeData
              }
              onStart={
                handleDailyChallenge
              }
            />

            <ContinueLearning
              history={
                history
              }
              quizzes={
                questions
              }
              onContinue={
                startQuiz
              }
            />
          </div>

          <WeeklyGoal
            history={
              history
            }
          />

          <WeeklyActivity
            history={
              history
            }
          />

          <CategoryPerformance
            history={
              history
            }
            quizzes={
              questions
            }
          />

          <QuizCategoryAnalytics
            history={
              history
            }
          />
        </div>

        {/* =================================================
            PROFILE
        ================================================= */}

        <section
          id="profile"
          className="
            scroll-mt-24
          "
        >
          <ProfileCard
  profile={profile}
  refreshKey={
    historyRefreshKey
  }
  onEdit={() =>
    setProfileModalOpen(
      true,
    )
  }
          />
        </section>

        {/* =================================================
            ACHIEVEMENTS
        ================================================= */}

        <section
          id="achievements"
          className="
            scroll-mt-24
          "
        >
          <Achievements
            refreshKey={
              historyRefreshKey
            }
          />
        </section>

        {/* =================================================
            CHALLENGE LIBRARY
        ================================================= */}

        <section
          id="categories"
          className="
            mt-24
            scroll-mt-24
          "
        >
          <SectionHeading
            eyebrow="Challenge library"
            title="Select your next mission"
            description="Choose a frontend topic and improve your scores across JavaScript, React, HTML, CSS, APIs, Git and more."
            aside={`${questions.length} categories / ${totalQuestions} questions`}
          />

          {/* =================================================
              RECOMMENDED PRACTICE
          ================================================= */}

          {recommendedPractice && (
            <motion.div
              initial={{
                opacity: 0,
                y: 16,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              className="
                mb-7
                overflow-hidden
                rounded-2xl
                border
                border-[#ffbd59]/25
                bg-[#ffbd59]/5
                p-5

                sm:p-6
              "
            >
              <div
                className="
                  flex
                  flex-col
                  gap-5

                  lg:flex-row
                  lg:items-center
                  lg:justify-between
                "
              >
                <div>
                  <p
                    className="
                      font-terminal
                      text-[10px]
                      font-black
                      uppercase
                      tracking-[0.16em]
                      text-[#c87a00]

                      dark:text-[#ffbd59]
                    "
                  >
                    &gt; recommended_practice
                  </p>

                  <h3
                    className="
                      mt-2
                      text-xl
                      font-black

                      sm:text-2xl
                    "
                  >
                    Practice{" "}
                    {
                      recommendedPractice.category
                    }{" "}
                    next
                  </h3>

                  <p
                    className="
                      mt-2
                      max-w-2xl
                      text-sm
                      leading-6
                      text-[var(--text-secondary)]
                    "
                  >
                    Your current average
                    accuracy in this topic
                    is{" "}
                    <strong>
                      {
                        recommendedPractice.averageAccuracy
                      }
                      %
                    </strong>
                    . Another attempt can
                    help strengthen this
                    area.
                  </p>
                </div>

                <motion.button
                  type="button"
                  onClick={
                    handlePracticeRecommended
                  }
                  whileHover={{
                    scale: 1.03,
                  }}
                  whileTap={{
                    scale: 0.97,
                  }}
                  className="
                    flex
                    min-h-11
                    shrink-0
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    border
                    border-[#ffbd59]/35
                    bg-[#ffbd59]/10
                    px-5
                    font-terminal
                    text-xs
                    font-black
                    uppercase
                    tracking-[0.08em]
                    text-[#c87a00]

                    dark:text-[#ffbd59]
                  "
                >
                  Practice Now

                  <FaArrowRight />
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* =================================================
              CATEGORY CARDS
          ================================================= */}

          <div
            className="
              grid
              gap-6

              md:grid-cols-2

              lg:grid-cols-3
            "
          >
            {questions.map(
              (
                quiz,
                index,
              ) => {
                const design =
                  categoryDesigns[
                    quiz.category
                  ] ||
                  defaultCategoryDesign;

                const Icon =
                  design.icon;

                /* ===========================================
                   DIFFICULTY
                =========================================== */

                const easyQuestions =
                  quiz.questions.filter(
                    (
                      question,
                    ) =>
                      question.difficulty ===
                      "Easy",
                  ).length;

                const mediumQuestions =
                  quiz.questions.filter(
                    (
                      question,
                    ) =>
                      question.difficulty ===
                      "Medium",
                  ).length;

                const hardQuestions =
                  quiz.questions.filter(
                    (
                      question,
                    ) =>
                      question.difficulty ===
                      "Hard",
                  ).length;

                /* ===========================================
                   HISTORY ANALYTICS
                =========================================== */

                const performance =
                  analyticsByCategory[
                    quiz.category
                  ] || {
                    attempts: 0,
                    completed: false,
                    bestAccuracy: 0,
                    averageAccuracy: 0,
                    totalCorrect: 0,
                    totalAnswered: 0,
                    totalXp: 0,
                    lastPlayedAt: null,
                  };

                const hasPlayed =
                  performance.attempts >
                  0;

                return (
                  <motion.article
                    key={
                      quiz.category
                    }
                    initial={{
                      opacity: 0,
                      y: 28,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                      amount: 0.15,
                    }}
                    transition={{
                      delay:
                        Math.min(
                          index *
                            0.05,
                          0.35,
                        ),

                      duration:
                        0.5,
                    }}
                    whileHover={{
                      y: -7,
                    }}
                    className="
                      group
                      relative
                      flex
                      min-h-full
                      flex-col
                      overflow-hidden
                      rounded-2xl
                      border
                      border-[var(--border)]
                      bg-[var(--panel-bg)]
                      p-6
                      shadow-[var(--shadow-small)]
                      backdrop-blur-xl
                    "
                  >
                    {/* Accent */}

                    <div
                      className="
                        absolute
                        inset-x-0
                        top-0
                        h-1
                      "
                      style={{
                        backgroundColor:
                          design.accent,
                      }}
                    />

                    {/* Glow */}

                    <div
                      className="
                        pointer-events-none
                        absolute
                        -right-16
                        -top-16
                        h-40
                        w-40
                        rounded-full
                        bg-[#8dfb56]/5
                        blur-3xl
                      "
                    />

                    <div
                      className="
                        relative
                        flex
                        h-full
                        flex-col
                      "
                    >
                      {/* Header */}

                      <div
                        className="
                          flex
                          items-start
                          justify-between
                          gap-4
                        "
                      >
                        <motion.div
                          whileHover={{
                            rotate: 5,
                            scale: 1.05,
                          }}
                          className={`
                            flex
                            h-16
                            w-16
                            items-center
                            justify-center
                            rounded-xl
                            border
                            text-3xl

                            ${design.iconBackground}
                          `}
                        >
                          <Icon />
                        </motion.div>

                        <div
                          className="
                            flex
                            flex-col
                            items-end
                            gap-2
                          "
                        >
                          {/* Status */}

                          <span
                            className={`
                              rounded-lg
                              border
                              px-3
                              py-1.5
                              font-terminal
                              text-[9px]
                              font-black
                              uppercase
                              tracking-[0.1em]

                              ${
                                hasPlayed
                                  ? `
                                    border-[#8dfb56]/25
                                    bg-[#8dfb56]/8
                                    text-[#3f9d1e]

                                    dark:text-[#8dfb56]
                                  `
                                  : `
                                    border-[#65d8ff]/25
                                    bg-[#65d8ff]/8
                                    text-[#168fbd]

                                    dark:text-[#65d8ff]
                                  `
                              }
                            `}
                          >
                            {hasPlayed
                              ? "✓ Completed"
                              : "New"}
                          </span>

                          <span
                            className="
                              rounded-lg
                              border
                              border-[var(--border)]
                              bg-[var(--panel-muted)]
                              px-2.5
                              py-1
                              font-terminal
                              text-[9px]
                              font-black
                              uppercase
                              tracking-[0.08em]
                              text-[var(--text-secondary)]
                            "
                          >
                            All levels
                          </span>
                        </div>
                      </div>

                      {/* Category */}

                      <p
                        className="
                          mt-7
                          font-terminal
                          text-xs
                          font-black
                          uppercase
                          tracking-[0.15em]
                          text-[#4fb728]

                          dark:text-[#8dfb56]
                        "
                      >
                        Topic module
                      </p>

                      <h3
                        className="
                          mt-2
                          text-2xl
                          font-black
                        "
                      >
                        {quiz.category}
                      </h3>

                      <p
                        className="
                          mt-3
                          min-h-20
                          text-sm
                          leading-7
                          text-[var(--text-secondary)]
                        "
                      >
                        {quiz.description ||
                          design.description}
                      </p>

                      {/* Difficulty */}

                      <div
                        className="
                          mt-6
                          grid
                          grid-cols-3
                          gap-2
                        "
                      >
                        <DifficultyBadge
                          label="Easy"
                          count={
                            easyQuestions
                          }
                          type="easy"
                        />

                        <DifficultyBadge
                          label="Medium"
                          count={
                            mediumQuestions
                          }
                          type="medium"
                        />

                        <DifficultyBadge
                          label="Hard"
                          count={
                            hardQuestions
                          }
                          type="hard"
                        />
                      </div>

                      {/* =================================================
                          PERFORMANCE
                      ================================================= */}

                      {hasPlayed ? (
                        <div
                          className="
                            mt-6
                            rounded-xl
                            border
                            border-[var(--border)]
                            bg-[var(--panel-muted)]
                            p-4
                          "
                        >
                          <div
                            className="
                              grid
                              grid-cols-3
                              gap-3
                            "
                          >
                            <PerformanceStat
                              value={`${performance.bestAccuracy}%`}
                              label="Best"
                            />

                            <PerformanceStat
                              value={`${performance.averageAccuracy}%`}
                              label="Average"
                            />

                            <PerformanceStat
                              value={
                                performance.attempts
                              }
                              label="Attempts"
                            />
                          </div>

                          {/* Progress */}

                          <div
                            className="
                              mt-4
                            "
                          >
                            <div
                              className="
                                mb-2
                                flex
                                items-center
                                justify-between
                                gap-3
                              "
                            >
                              <span
                                className="
                                  font-terminal
                                  text-[9px]
                                  font-black
                                  uppercase
                                  tracking-wider
                                  text-[var(--text-secondary)]
                                "
                              >
                                Best accuracy
                              </span>

                              <span
                                className="
                                  font-terminal
                                  text-[10px]
                                  font-black
                                  text-[#4fb728]

                                  dark:text-[#8dfb56]
                                "
                              >
                                {
                                  performance.bestAccuracy
                                }
                                %
                              </span>
                            </div>

                            <div
                              className="
                                h-1.5
                                overflow-hidden
                                rounded-full
                                bg-black/10

                                dark:bg-white/10
                              "
                            >
                              <motion.div
                                initial={{
                                  width:
                                    0,
                                }}
                                whileInView={{
                                  width: `${performance.bestAccuracy}%`,
                                }}
                                viewport={{
                                  once: true,
                                }}
                                transition={{
                                  duration:
                                    0.7,
                                  delay:
                                    0.15,
                                }}
                                className="
                                  h-full
                                  rounded-full
                                  bg-[#8dfb56]
                                "
                              />
                            </div>
                          </div>

                          {/* Last played */}

                          <div
                            className="
                              mt-4
                              flex
                              flex-wrap
                              items-center
                              justify-between
                              gap-2
                              border-t
                              border-[var(--border)]
                              pt-3
                            "
                          >
                            <span
                              className="
                                font-terminal
                                text-[9px]
                                font-black
                                uppercase
                                tracking-wider
                                text-[var(--text-secondary)]
                              "
                            >
                              Last played
                            </span>

                            <span
                              className="
                                text-xs
                                font-bold
                                text-[var(--text-primary)]
                              "
                            >
                              {formatLastPlayed(
                                performance.lastPlayedAt,
                              )}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div
                          className="
                            mt-6
                            rounded-xl
                            border
                            border-dashed
                            border-[var(--border)]
                            bg-[var(--panel-muted)]
                            p-4
                          "
                        >
                          <p
                            className="
                              font-terminal
                              text-[10px]
                              font-black
                              uppercase
                              tracking-[0.12em]
                              text-[#4fb728]

                              dark:text-[#8dfb56]
                            "
                          >
                            &gt; no_attempts
                          </p>

                          <p
                            className="
                              mt-2
                              text-sm
                              leading-6
                              text-[var(--text-secondary)]
                            "
                          >
                            You haven't
                            completed this
                            challenge yet.
                            Launch it to
                            record your
                            first score.
                          </p>
                        </div>
                      )}

                      {/* =================================================
                          FOOTER
                      ================================================= */}

                      <div
                        className="
                          mt-auto
                          pt-6
                        "
                      >
                        <div
                          className="
                            flex
                            items-center
                            justify-between
                            gap-4
                            border-t
                            border-[var(--border)]
                            pt-5
                          "
                        >
                          <div
                            className="
                              flex
                              items-center
                              gap-2
                              text-sm
                              font-semibold
                              text-[var(--text-secondary)]
                            "
                          >
                            <FaTrophy />

                            <span>
                              {
                                quiz
                                  .questions
                                  .length
                              }{" "}
                              questions
                            </span>
                          </div>

                          <motion.button
                            type="button"
                            onClick={() => {
                              if (
                                typeof startQuiz ===
                                "function"
                              ) {
                                startQuiz(
                                  quiz,
                                );
                              }
                            }}
                            whileHover={{
                              scale:
                                1.03,
                            }}
                            whileTap={{
                              scale:
                                0.96,
                            }}
                            className={`
                              flex
                              items-center
                              gap-2
                              rounded-lg
                              border
                              px-4
                              py-2.5
                              font-terminal
                              text-xs
                              font-black
                              uppercase
                              tracking-[0.08em]

                              ${design.button}
                            `}
                          >
                            {hasPlayed
                              ? "Retry"
                              : "Launch"}

                            <FaArrowRight
                              className="
                                text-xs
                                transition-transform
                                group-hover:translate-x-1
                              "
                            />
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              },
            )}
          </div>
        </section>

        {/* =================================================
            HISTORY
        ================================================= */}

        <section
          id="history"
          className="
            scroll-mt-24
          "
        >
          <QuizHistory
              refreshKey={
    historyRefreshKey
  }
  onRetry={
    handleRetryFromHistory
  }
          />
        </section>
      </div>

      {/* ===================================================
          EDIT PROFILE
      =================================================== */}

      <EditProfileModal
        open={
          profileModalOpen
        }
        profile={
          profile
        }
        onClose={() =>
          setProfileModalOpen(
            false,
          )
        }
        onSave={
          handleSaveProfile
        }
      />
    </div>
  );
}

/* =========================================================
   PERFORMANCE STAT
========================================================= */

function PerformanceStat({
  value,
  label,
}) {
  return (
    <div
      className="
        text-center
      "
    >
      <p
        className="
          text-lg
          font-black
          text-[var(--text-primary)]
        "
      >
        {value}
      </p>

      <p
        className="
          mt-1
          font-terminal
          text-[8px]
          font-black
          uppercase
          tracking-[0.1em]
          text-[var(--text-secondary)]
        "
      >
        {label}
      </p>
    </div>
  );
}

/* =========================================================
   SECTION HEADING
========================================================= */

function SectionHeading({
  eyebrow,
  title,
  description,
  aside,
}) {
  return (
    <div
      className="
        mb-8
        flex
        flex-col
        gap-5

        lg:flex-row
        lg:items-end
        lg:justify-between
      "
    >
      <div>
        <p
          className="
            font-terminal
            text-xs
            font-black
            uppercase
            tracking-[0.18em]
            text-[#4fb728]

            dark:text-[#8dfb56]
          "
        >
          &gt; {eyebrow}
        </p>

        <h2
          className="
            mt-3
            text-3xl
            font-black
            tracking-tight

            sm:text-5xl
          "
        >
          {title}
        </h2>

        <p
          className="
            mt-4
            max-w-2xl
            text-sm
            leading-7
            text-[var(--text-secondary)]
          "
        >
          {description}
        </p>
      </div>

      {aside && (
        <div
          className="
            rounded-xl
            border
            border-[var(--border)]
            bg-[var(--panel-bg)]
            px-5
            py-4
            font-terminal
            text-xs
            font-bold
            uppercase
            tracking-[0.1em]
            text-[var(--text-secondary)]
            shadow-[var(--shadow-small)]
          "
        >
          {aside}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   DIFFICULTY BADGE
========================================================= */

function DifficultyBadge({
  label,
  count,
  type,
}) {
  const styles = {
    easy:
      "border-[#8dfb56]/25 bg-[#8dfb56]/7 text-[#3f9d1e] dark:text-[#8dfb56]",

    medium:
      "border-[#ffbd59]/25 bg-[#ffbd59]/8 text-[#c87a00] dark:text-[#ffbd59]",

    hard:
      "border-[#ff675f]/25 bg-[#ff675f]/8 text-[#d94943] dark:text-[#ff817a]",
  };

  return (
    <div
      className={`
        rounded-lg
        border
        px-2
        py-2.5
        text-center

        ${styles[type]}
      `}
    >
      <p
        className="
          font-terminal
          text-sm
          font-black
        "
      >
        {count}
      </p>

      <p
        className="
          mt-1
          font-terminal
          text-[9px]
          font-black
          uppercase
          tracking-wide
        "
      >
        {label}
      </p>
    </div>
  );
}

export default Home;