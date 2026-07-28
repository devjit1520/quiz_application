import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import {
  FaCalendarAlt,
  FaHistory,
  FaTrashAlt,
  FaTrophy,
} from "react-icons/fa";

import {
  clearQuizHistory,
  getQuizHistory,
} from "../../utils/quizStorage";

function QuizHistory({
  refreshKey = 0,
}) {
  const [history, setHistory] =
    useState([]);

  useEffect(() => {
    setHistory(getQuizHistory());
  }, [refreshKey]);

  const handleClearHistory = () => {
    const shouldClear = window.confirm(
      "Are you sure you want to clear your quiz history?",
    );

    if (!shouldClear) {
      return;
    }

    clearQuizHistory();
    setHistory([]);
  };

  if (history.length === 0) {
    return (
      <section className="mt-20">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
            Your activity
          </p>

          <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Quiz history
          </h2>
        </div>

        <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white/70 px-6 py-14 text-center shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-2xl text-slate-500 dark:bg-white/10 dark:text-slate-300">
            <FaHistory />
          </div>

          <h3 className="mt-5 text-xl font-black">
            No quiz attempts yet
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
            Complete your first quiz and your score
            will appear here.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="mt-20">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
            Your activity
          </p>

          <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Quiz history
          </h2>
        </div>

        <button
          type="button"
          onClick={handleClearHistory}
          className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-100 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
        >
          <FaTrashAlt />

          Clear history
        </button>
      </div>

      <div className="grid gap-4">
        {history.map(
          (attempt, index) => (
            <motion.article
              key={attempt.id}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.05,
              }}
              className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 text-xl text-white shadow-lg shadow-cyan-500/20">
                  <FaTrophy />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-black">
                      {attempt.category}
                    </h3>

                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                      {attempt.difficulty || "Mixed"}
                    </span>
                  </div>

                  <p className="mt-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <FaCalendarAlt />

                    {formatQuizDate(
                      attempt.completedAt,
                    )}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
                <HistoryValue
                  label="Score"
                  value={`${attempt.score}/${attempt.totalQuestions}`}
                />

                <HistoryValue
                  label="Result"
                  value={`${attempt.percentage}%`}
                  highlight
                />
              </div>
            </motion.article>
          ),
        )}
      </div>
    </section>
  );
}

function HistoryValue({
  label,
  value,
  highlight = false,
}) {
  return (
    <div
      className={`min-w-24 rounded-xl px-4 py-3 text-center ${
        highlight
          ? "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300"
          : "bg-slate-50 text-slate-800 dark:bg-white/5 dark:text-white"
      }`}
    >
      <p className="text-lg font-black">
        {value}
      </p>

      <p className="mt-1 text-xs font-semibold opacity-70">
        {label}
      </p>
    </div>
  );
}

function formatQuizDate(dateValue) {
  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  return new Intl.DateTimeFormat(
    "en-US",
    {
      dateStyle: "medium",
      timeStyle: "short",
    },
  ).format(date);
}

export default QuizHistory;