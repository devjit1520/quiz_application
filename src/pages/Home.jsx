import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCode,
  FaHtml5,
  FaJs,
  FaReact,
  FaTrophy,
} from "react-icons/fa";

import { questions } from "../data/questions";

import QuizHistory from "../components/quiz/QuizHistory";

const categoryDesigns = {
  JavaScript: {
    icon: FaJs,
    gradient: "from-yellow-400 to-orange-500",
    shadow: "hover:shadow-yellow-500/20",
    iconBackground:
      "bg-yellow-100 text-yellow-600 dark:bg-yellow-500/10 dark:text-yellow-400",
    description:
      "Test variables, functions, arrays, objects, JSON and modern JavaScript concepts.",
  },

  React: {
    icon: FaReact,
    gradient: "from-cyan-400 to-blue-600",
    shadow: "hover:shadow-cyan-500/20",
    iconBackground:
      "bg-cyan-100 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400",
    description:
      "Challenge your knowledge of JSX, components, props, state and React hooks.",
  },

  HTML: {
    icon: FaHtml5,
    gradient: "from-orange-400 to-red-500",
    shadow: "hover:shadow-orange-500/20",
    iconBackground:
      "bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
    description:
      "Review semantic HTML, forms, elements, links, images and page structure.",
  },
};

function Home({ startQuiz, historyRefreshKey, }) {
  const totalQuestions = questions.reduce(
    (total, quiz) => total + quiz.questions.length,
    0,
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 px-5 pb-16 pt-24 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white sm:px-8">
      {/* Decorative backgrounds */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl dark:bg-cyan-500/10" />

        <div className="absolute -right-32 top-32 h-96 w-96 rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-500/10" />

        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl dark:bg-blue-500/10" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700 shadow-sm dark:border-cyan-500/20 dark:bg-cyan-500/10 dark:text-cyan-300">
            <FaCode />

            <span>Modern developer quiz platform</span>
          </div>

          <h1 className="text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl">
            Learn faster with
            <span className="mt-2 block bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-600 bg-clip-text text-transparent">
              interactive quizzes
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-400 sm:text-lg">
            Select a category, answer questions before the timer ends and
            improve your frontend development knowledge.
          </p>
        </motion.section>

        {/* Statistics */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3"
        >
          <StatCard
            value={questions.length}
            label="Quiz categories"
          />

          <StatCard
            value={totalQuestions}
            label="Total questions"
          />

          <StatCard
            value="15s"
            label="Time per question"
          />
        </motion.section>

        {/* Categories */}
        <section className="mt-20">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
                Choose your challenge
              </p>

              <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
                Quiz categories
              </h2>
            </div>

            <p className="max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
              Every quiz includes a timer, progress tracking, score calculation
              and a final result.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {questions.map((quiz, index) => {
              const design =
                categoryDesigns[quiz.category] ||
                categoryDesigns.JavaScript;

              const Icon = design.icon;

              return (
                <motion.article
                  key={quiz.category}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.2 + index * 0.1,
                    duration: 0.5,
                  }}
                  whileHover={{ y: -8 }}
                  className={`group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-7 shadow-lg shadow-slate-200/50 transition-all duration-300 hover:border-transparent hover:shadow-2xl ${design.shadow} dark:border-white/10 dark:bg-slate-900/80 dark:shadow-none`}
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${design.gradient}`}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl text-3xl ${design.iconBackground}`}
                    >
                      <Icon />
                    </div>

                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                      All levels
                    </span>
                  </div>

                  <h3 className="mt-7 text-2xl font-black">
                    {quiz.category}
                  </h3>

                  <p className="mt-3 min-h-20 text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {design.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-slate-200 pt-5 dark:border-white/10">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
                      <FaTrophy />

                      <span>{quiz.questions.length} questions</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => startQuiz(quiz)}
                      className={`flex items-center gap-2 rounded-xl bg-gradient-to-r ${design.gradient} px-4 py-2.5 text-sm font-bold text-white shadow-lg transition duration-300 group-hover:scale-105`}
                    >
                      Start

                      <FaArrowRight className="text-xs" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        <QuizHistory
  refreshKey={historyRefreshKey}
/>

      </div>
    </div>
  );
}

function StatCard({ value, label }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/80 p-5 text-center shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
      <p className="text-2xl font-black text-slate-900 dark:text-white">
        {value}
      </p>

      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        {label}
      </p>
    </div>
  );
}

export default Home;