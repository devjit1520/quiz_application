import {
  useEffect,
  useState,
} from "react";

import { motion } from "framer-motion";

import {
  FaArrowRight,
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

import ProfileCard from "../components/profile/ProfileCard";
import Achievements from "../components/profile/Achievements";
import EditProfileModal from "../components/profile/EditProfileModal";

import QuizHistory from "../components/quiz/QuizHistory";

import { questions } from "../data/questions";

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
};

function Home({
  startQuiz,
  startDailyChallenge,
  historyRefreshKey = 0,
}) {
  const [profile, setProfile] =
    useState(() => getProfile());

  const [history, setHistory] =
    useState(() =>
      getQuizHistory(),
    );

  const [
    profileModalOpen,
    setProfileModalOpen,
  ] = useState(false);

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

  useEffect(() => {
    setProfile(getProfile());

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

  const totalQuestions =
    questions.reduce(
      (total, quiz) =>
        total +
        quiz.questions.length,
      0,
    );

  const handleDailyChallenge = () => {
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

    const today = new Date();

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
        difficulty: "Mixed",

        questionCount:
          Math.min(
            5,
            selectedQuiz.questions
              .length,
          ),

        timePerQuestion: 15,

        shuffleQuestions: true,
        shuffleOptions: true,
      },
    });
  };

  const handleStartLearning = () => {
    const firstQuiz =
      questions[0];

    if (firstQuiz) {
      startQuiz(firstQuiz);
    }
  };

  const handleViewDashboard = () => {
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

  const handleSaveProfile = (
    name,
  ) => {
    const updatedProfile =
      updateProfileName(name);

    setProfile(updatedProfile);
    setProfileModalOpen(false);
  };

  return (
    <div
      id="home"
      className="relative min-h-screen overflow-hidden bg-[var(--page-bg)] px-5 pb-16 pt-28 text-[var(--text-primary)] transition-colors duration-300 sm:px-8"
    >
      <div className="relative mx-auto max-w-7xl">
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

        <div
          id="dashboard"
          className="mt-20 scroll-mt-24 space-y-8"
        >
          <SectionHeading
            eyebrow="System dashboard"
            title="Learning command center"
            description="Review your active challenge, weekly consistency, goals and category performance."
          />

          <DashboardHeader
            profile={profile}
          />

          <QuickStats
            profile={profile}
          />

          <div className="grid gap-6 lg:grid-cols-2">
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
              history={history}
              quizzes={questions}
              onContinue={
                startQuiz
              }
            />
          </div>

          <WeeklyGoal
            history={history}
          />

          <WeeklyActivity
            history={history}
          />

          <CategoryPerformance
            history={history}
            quizzes={questions}
          />
        </div>

        <section
          id="profile"
          className="scroll-mt-24"
        >
          <ProfileCard
            profile={profile}
            onEdit={() =>
              setProfileModalOpen(
                true,
              )
            }
          />
        </section>

        <section
          id="achievements"
          className="scroll-mt-24"
        >
          <Achievements
            refreshKey={
              historyRefreshKey
            }
          />
        </section>

        <section
          id="categories"
          className="mt-24 scroll-mt-24"
        >
          <SectionHeading
            eyebrow="Challenge library"
            title="Select your next mission"
            description="Choose a frontend topic and configure the difficulty, timer and question count before launching."
            aside={`${questions.length} categories / ${totalQuestions} questions`}
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {questions.map(
              (
                quiz,
                index,
              ) => {
                const design =
                  categoryDesigns[
                    quiz.category
                  ] ||
                  categoryDesigns.JavaScript;

                const Icon =
                  design.icon;

                const easyQuestions =
                  quiz.questions.filter(
                    (question) =>
                      question.difficulty ===
                      "Easy",
                  ).length;

                const mediumQuestions =
                  quiz.questions.filter(
                    (question) =>
                      question.difficulty ===
                      "Medium",
                  ).length;

                const hardQuestions =
                  quiz.questions.filter(
                    (question) =>
                      question.difficulty ===
                      "Hard",
                  ).length;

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
                      amount: 0.2,
                    }}
                    transition={{
                      delay:
                        index * 0.08,

                      duration: 0.5,
                    }}
                    whileHover={{
                      y: -7,
                    }}
                    className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--panel-bg)] p-6 shadow-[var(--shadow-small)] backdrop-blur-xl"
                  >
                    <div
                      className="absolute inset-x-0 top-0 h-1"
                      style={{
                        backgroundColor:
                          design.accent,
                      }}
                    />

                    <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#8dfb56]/5 blur-3xl" />

                    <div className="relative">
                      <div className="flex items-start justify-between gap-4">
                        <motion.div
                          whileHover={{
                            rotate: 5,
                            scale: 1.05,
                          }}
                          className={`flex h-16 w-16 items-center justify-center rounded-xl border text-3xl ${design.iconBackground}`}
                        >
                          <Icon />
                        </motion.div>

                        <span className="rounded-lg border border-[var(--border)] bg-[var(--panel-muted)] px-3 py-1.5 font-terminal text-[10px] font-black uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                          All levels
                        </span>
                      </div>

                      <p className="mt-7 font-terminal text-xs font-black uppercase tracking-[0.15em] text-[#4fb728] dark:text-[#8dfb56]">
                        Topic module
                      </p>

                      <h3 className="mt-2 text-2xl font-black">
                        {quiz.category}
                      </h3>

                      <p className="mt-3 min-h-20 text-sm leading-7 text-[var(--text-secondary)]">
                        {quiz.description ||
                          design.description}
                      </p>

                      <div className="mt-6 grid grid-cols-3 gap-2">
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

                      <div className="mt-7 flex items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
                        <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)]">
                          <FaTrophy />

                          <span>
                            {
                              quiz.questions
                                .length
                            }{" "}
                            questions
                          </span>
                        </div>

                        <motion.button
                          type="button"
                          onClick={() =>
                            startQuiz(
                              quiz,
                            )
                          }
                          whileHover={{
                            scale: 1.03,
                          }}
                          whileTap={{
                            scale: 0.96,
                          }}
                          className={`flex items-center gap-2 rounded-lg border px-4 py-2.5 font-terminal text-xs font-black uppercase tracking-[0.08em] ${design.button}`}
                        >
                          Launch

                          <FaArrowRight className="text-xs transition group-hover:translate-x-1" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.article>
                );
              },
            )}
          </div>
        </section>

        <section
          id="history"
          className="scroll-mt-24"
        >
          <QuizHistory
            refreshKey={
              historyRefreshKey
            }
          />
        </section>
      </div>

      <EditProfileModal
        open={profileModalOpen}
        profile={profile}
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

function SectionHeading({
  eyebrow,
  title,
  description,
  aside,
}) {
  return (
    <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="font-terminal text-xs font-black uppercase tracking-[0.18em] text-[#4fb728] dark:text-[#8dfb56]">
          &gt; {eyebrow}
        </p>

        <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
          {title}
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--text-secondary)]">
          {description}
        </p>
      </div>

      {aside && (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--panel-bg)] px-5 py-4 font-terminal text-xs font-bold uppercase tracking-[0.1em] text-[var(--text-secondary)] shadow-[var(--shadow-small)]">
          {aside}
        </div>
      )}
    </div>
  );
}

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
      className={`rounded-lg border px-2 py-2.5 text-center ${styles[type]}`}
    >
      <p className="font-terminal text-sm font-black">
        {count}
      </p>

      <p className="mt-1 font-terminal text-[9px] font-black uppercase tracking-wide">
        {label}
      </p>
    </div>
  );
}

export default Home;