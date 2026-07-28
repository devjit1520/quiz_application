import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  FaCalendarAlt,
  FaChartLine,
  FaCheck,
  FaChevronDown,
  FaClock,
  FaCode,
  FaFilter,
  FaFire,
  FaHistory,
  FaHtml5,
  FaJs,
  FaReact,
  FaSearch,
  FaTerminal,
  FaTrash,
  FaTrophy,
} from "react-icons/fa";

import {
  clearQuizHistory,
  getQuizHistory,
} from "../../utils/quizStorage";

const categoryDesigns = {
  JavaScript: {
    icon: FaJs,
    accent: "#ffbd59",
    iconClass:
      "border-[#ffbd59]/25 bg-[#ffbd59]/8 text-[#d88b00] dark:text-[#ffbd59]",
  },

  React: {
    icon: FaReact,
    accent: "#65d8ff",
    iconClass:
      "border-[#65d8ff]/25 bg-[#65d8ff]/8 text-[#168fbd] dark:text-[#65d8ff]",
  },

  HTML: {
    icon: FaHtml5,
    accent: "#ff8f5a",
    iconClass:
      "border-[#ff8f5a]/25 bg-[#ff8f5a]/8 text-[#d55a22] dark:text-[#ff8f5a]",
  },
};

const filterOptions = [
  {
    value: "all",
    label: "All attempts",
  },
  {
    value: "normal",
    label: "Normal quiz",
  },
  {
    value: "daily",
    label: "Daily challenge",
  },
];

function QuizHistory({
  refreshKey = 0,
}) {
  const [history, setHistory] =
    useState(() =>
      getQuizHistory(),
    );

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState("all");

  const [
    filterMenuOpen,
    setFilterMenuOpen,
  ] = useState(false);

  const [
    clearConfirmOpen,
    setClearConfirmOpen,
  ] = useState(false);

  useEffect(() => {
    setHistory(
      getQuizHistory(),
    );
  }, [refreshKey]);

  const filteredHistory =
    useMemo(() => {
      const normalizedSearch =
        search
          .trim()
          .toLowerCase();

      return history.filter(
        (attempt) => {
          const category =
            String(
              attempt?.category ||
                "",
            ).toLowerCase();

          const difficulty =
            String(
              attempt?.difficulty ||
                "",
            ).toLowerCase();

          const mode =
            attempt?.mode ===
            "daily"
              ? "daily"
              : "normal";

          const matchesSearch =
            !normalizedSearch ||
            category.includes(
              normalizedSearch,
            ) ||
            difficulty.includes(
              normalizedSearch,
            );

          const matchesFilter =
            filter === "all" ||
            mode === filter;

          return (
            matchesSearch &&
            matchesFilter
          );
        },
      );
    }, [
      filter,
      history,
      search,
    ]);

  const analytics = useMemo(
    () =>
      calculateHistoryAnalytics(
        history,
      ),
    [history],
  );

  const handleClearHistory =
    () => {
      clearQuizHistory();

      setHistory([]);
      setClearConfirmOpen(false);
    };

  const selectedFilter =
    filterOptions.find(
      (option) =>
        option.value === filter,
    ) || filterOptions[0];

  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 24,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.08,
      }}
      transition={{
        duration: 0.5,
      }}
      className="mt-24"
    >
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-terminal text-xs font-black uppercase tracking-[0.18em] text-[#4fb728] dark:text-[#8dfb56]">
            &gt; quiz.history
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
            Attempt archive
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--text-secondary)]">
            Review previous quiz sessions,
            accuracy scores, difficulty modes
            and challenge completion records.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <HistorySummary
            label="Attempts"
            value={
              analytics.totalAttempts
            }
            accent="#65d8ff"
          />

          <HistorySummary
            label="Average"
            value={`${analytics.averagePercentage}%`}
            accent="#8dfb56"
          />

          <HistorySummary
            label="Best"
            value={`${analytics.bestPercentage}%`}
            accent="#ffbd59"
          />
        </div>
      </div>

      <div className="terminal-panel relative overflow-hidden rounded-2xl">
        <div className="noise-layer" />

        {/* Header */}
        <div className="relative flex flex-col gap-4 border-b border-[#8dfb56]/15 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <span className="h-3 w-3 rounded-full bg-[#ff675f]" />
              <span className="h-3 w-3 rounded-full bg-[#ffbd45]" />
              <span className="h-3 w-3 rounded-full bg-[#38d890]" />
            </div>

            <span className="h-5 w-px bg-white/10" />

            <div className="flex items-center gap-2 font-terminal text-xs font-black uppercase tracking-[0.15em] text-[#8dfb56]">
              <FaTerminal />

              attempts.archive
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-[#65d8ff]/20 bg-[#65d8ff]/7 px-3 py-1.5 font-terminal text-[10px] font-black uppercase tracking-[0.1em] text-[#65d8ff]">
            <FaHistory />

            {history.length} records
          </div>
        </div>

        <div className="relative p-5 sm:p-7">
          {/* Toolbar */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[var(--text-muted)]" />

              <input
                type="search"
                value={search}
                onChange={(event) =>
                  setSearch(
                    event.target.value,
                  )
                }
                placeholder="Search category or difficulty..."
                className="w-full rounded-xl border border-white/10 bg-white/[0.035] py-3.5 pl-11 pr-4 font-terminal text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#8dfb56]/40 focus:bg-[#8dfb56]/5"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setFilterMenuOpen(
                      (previous) =>
                        !previous,
                    )
                  }
                  className="flex w-full min-w-48 items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3.5 font-terminal text-xs font-black uppercase tracking-[0.08em] text-slate-300 transition hover:border-[#65d8ff]/30 hover:text-[#65d8ff]"
                >
                  <span className="flex items-center gap-2">
                    <FaFilter />

                    {
                      selectedFilter.label
                    }
                  </span>

                  <motion.span
                    animate={{
                      rotate:
                        filterMenuOpen
                          ? 180
                          : 0,
                    }}
                  >
                    <FaChevronDown />
                  </motion.span>
                </button>

                <AnimatePresence>
                  {filterMenuOpen && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        y: -8,
                        scale: 0.96,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        y: -8,
                        scale: 0.96,
                      }}
                      className="absolute right-0 top-full z-30 mt-2 w-full overflow-hidden rounded-xl border border-[#65d8ff]/20 bg-[#0d1109] p-1.5 shadow-2xl"
                    >
                      {filterOptions.map(
                        (option) => (
                          <button
                            key={
                              option.value
                            }
                            type="button"
                            onClick={() => {
                              setFilter(
                                option.value,
                              );

                              setFilterMenuOpen(
                                false,
                              );
                            }}
                            className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 font-terminal text-xs font-black transition ${
                              filter ===
                              option.value
                                ? "bg-[#65d8ff]/10 text-[#65d8ff]"
                                : "text-slate-400 hover:bg-white/5 hover:text-white"
                            }`}
                          >
                            {
                              option.label
                            }

                            {filter ===
                              option.value && (
                              <FaCheck />
                            )}
                          </button>
                        ),
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() =>
                  setClearConfirmOpen(
                    true,
                  )
                }
                disabled={
                  history.length === 0
                }
                className="flex items-center justify-center gap-2 rounded-xl border border-[#ff675f]/25 bg-[#ff675f]/7 px-4 py-3.5 font-terminal text-xs font-black uppercase tracking-[0.08em] text-[#ff817a] transition hover:bg-[#ff675f]/12 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <FaTrash />

                Clear archive
              </button>
            </div>
          </div>

          {/* Content */}
          {history.length === 0 ? (
            <EmptyHistory />
          ) : filteredHistory.length ===
            0 ? (
            <NoSearchResults />
          ) : (
            <div className="mt-7 space-y-4">
              {filteredHistory.map(
                (
                  attempt,
                  index,
                ) => (
                  <HistoryCard
                    key={
                      attempt.id ||
                      `${attempt.completedAt}-${index}`
                    }
                    attempt={
                      attempt
                    }
                    index={index}
                  />
                ),
              )}
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {clearConfirmOpen && (
          <ConfirmClearModal
            onCancel={() =>
              setClearConfirmOpen(
                false,
              )
            }
            onConfirm={
              handleClearHistory
            }
          />
        )}
      </AnimatePresence>
    </motion.section>
  );
}

function HistoryCard({
  attempt,
  index,
}) {
  const design =
    categoryDesigns[
      attempt.category
    ] || {
      icon: FaCode,
      accent: "#c8a5ff",
      iconClass:
        "border-[#c8a5ff]/25 bg-[#c8a5ff]/8 text-[#c8a5ff]",
    };

  const Icon = design.icon;

  const percentage =
    Math.min(
      Math.max(
        Number(
          attempt.percentage,
        ) || 0,
        0,
      ),
      100,
    );

  const score =
    Number(attempt.score) || 0;

  const totalQuestions =
    Number(
      attempt.totalQuestions,
    ) || 0;

  const mode =
    attempt.mode === "daily"
      ? "Daily challenge"
      : "Normal quiz";

  const completedDate =
    formatAttemptDate(
      attempt.completedAt,
    );

  const status =
    getAttemptStatus(
      percentage,
    );

  return (
    <motion.article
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
      transition={{
        delay:
          Math.min(
            index * 0.05,
            0.3,
          ),
      }}
      whileHover={{
        y: -3,
      }}
      className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.025] p-5"
    >
      <div
        className="absolute inset-y-0 left-0 w-[3px]"
        style={{
          backgroundColor:
            design.accent,
        }}
      />

      <div className="grid gap-5 xl:grid-cols-[1fr_auto] xl:items-center">
        <div className="flex min-w-0 items-start gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border text-xl ${design.iconClass}`}
          >
            <Icon />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-black text-white">
                {attempt.category ||
                  "Quiz"}
              </h3>

              <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-terminal text-[8px] font-black uppercase tracking-[0.1em] text-slate-500">
                {attempt.difficulty ||
                  "Mixed"}
              </span>

              <span
                className={`rounded-md border px-2.5 py-1 font-terminal text-[8px] font-black uppercase tracking-[0.1em] ${
                  attempt.mode ===
                  "daily"
                    ? "border-[#ffbd59]/20 bg-[#ffbd59]/7 text-[#ffbd59]"
                    : "border-[#65d8ff]/20 bg-[#65d8ff]/7 text-[#65d8ff]"
                }`}
              >
                {mode}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-terminal text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500">
              <span className="flex items-center gap-2">
                <FaCalendarAlt />

                {completedDate}
              </span>

              <span className="flex items-center gap-2">
                <FaTrophy />

                {score}/
                {totalQuestions}
              </span>

              <span className="flex items-center gap-2">
                <FaClock />

                Completed
              </span>
            </div>

            <div className="mt-4 max-w-xl">
              <div className="flex items-center justify-between font-terminal text-[9px] font-black uppercase tracking-[0.1em]">
                <span className="text-slate-600">
                  accuracy
                </span>

                <span
                  style={{
                    color:
                      status.accent,
                  }}
                >
                  {percentage}%
                </span>
              </div>

              <div className="mt-2 h-2 overflow-hidden rounded-sm bg-white/5">
                <motion.div
                  initial={{
                    width: 0,
                  }}
                  whileInView={{
                    width: `${percentage}%`,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.75,
                  }}
                  className="h-full"
                  style={{
                    backgroundColor:
                      status.accent,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-5 border-t border-white/10 pt-4 xl:min-w-52 xl:border-l xl:border-t-0 xl:pl-6 xl:pt-0">
          <div>
            <p className="font-terminal text-[9px] font-black uppercase tracking-[0.1em] text-slate-600">
              result
            </p>

            <p
              className="mt-2 font-terminal text-3xl font-black"
              style={{
                color:
                  status.accent,
              }}
            >
              {percentage}%
            </p>

            <p
              className="mt-1 font-terminal text-[9px] font-black uppercase tracking-[0.1em]"
              style={{
                color:
                  status.accent,
              }}
            >
              {status.label}
            </p>
          </div>

          <FaChartLine
            className="text-2xl"
            style={{
              color:
                status.accent,
            }}
          />
        </div>
      </div>
    </motion.article>
  );
}

function ConfirmClearModal({
  onCancel,
  onConfirm,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
      }}
      onClick={onCancel}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 px-5 backdrop-blur-md"
    >
      <motion.div
        initial={{
          opacity: 0,
          y: 25,
          scale: 0.95,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        exit={{
          opacity: 0,
          y: 20,
          scale: 0.96,
        }}
        onClick={(event) =>
          event.stopPropagation()
        }
        className="terminal-panel w-full max-w-md overflow-hidden rounded-2xl"
      >
        <div className="flex items-center gap-3 border-b border-[#ff675f]/20 px-5 py-4">
          <FaTrash className="text-[#ff817a]" />

          <p className="font-terminal text-xs font-black uppercase tracking-[0.14em] text-[#ff817a]">
            delete_archive.command
          </p>
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-black text-white">
            Clear quiz history?
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-400">
            All saved quiz attempts will be
            permanently removed. Your XP,
            profile and achievements will not
            be reset.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 font-terminal text-xs font-black uppercase tracking-[0.08em] text-slate-300"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={onConfirm}
              className="rounded-xl border border-[#ff675f]/30 bg-[#ff675f]/10 px-4 py-3.5 font-terminal text-xs font-black uppercase tracking-[0.08em] text-[#ff817a]"
            >
              Delete all
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function HistorySummary({
  label,
  value,
  accent,
}) {
  return (
    <div className="min-w-24 rounded-xl border border-[var(--border)] bg-[var(--panel-bg)] px-4 py-3 text-center shadow-[var(--shadow-small)]">
      <p
        className="font-terminal text-xl font-black"
        style={{
          color: accent,
        }}
      >
        {value}
      </p>

      <p className="mt-1 font-terminal text-[8px] font-black uppercase tracking-[0.1em] text-[var(--text-muted)]">
        {label}
      </p>
    </div>
  );
}

function EmptyHistory() {
  return (
    <div className="mt-7 rounded-xl border border-dashed border-white/10 bg-white/[0.025] px-6 py-14 text-center">
      <FaHistory className="mx-auto text-3xl text-slate-600" />

      <p className="mt-4 font-terminal text-xs font-black uppercase tracking-[0.14em] text-slate-600">
        archive_empty
      </p>

      <h3 className="mt-3 text-xl font-black text-white">
        No quiz attempts saved
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">
        Complete a quiz to generate your
        first attempt record.
      </p>
    </div>
  );
}

function NoSearchResults() {
  return (
    <div className="mt-7 rounded-xl border border-dashed border-white/10 bg-white/[0.025] px-6 py-12 text-center">
      <FaSearch className="mx-auto text-2xl text-slate-600" />

      <h3 className="mt-4 text-lg font-black text-white">
        No matching records
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        Try another category, difficulty or
        history filter.
      </p>
    </div>
  );
}

function calculateHistoryAnalytics(
  history,
) {
  const totalAttempts =
    history.length;

  if (totalAttempts === 0) {
    return {
      totalAttempts: 0,
      averagePercentage: 0,
      bestPercentage: 0,
    };
  }

  const percentages =
    history.map(
      (attempt) =>
        Number(
          attempt.percentage,
        ) || 0,
    );

  const averagePercentage =
    Math.round(
      percentages.reduce(
        (total, value) =>
          total + value,
        0,
      ) / totalAttempts,
    );

  return {
    totalAttempts,
    averagePercentage,
    bestPercentage:
      Math.max(
        ...percentages,
      ),
  };
}

function getAttemptStatus(
  percentage,
) {
  if (percentage >= 80) {
    return {
      label: "Excellent",
      accent: "#8dfb56",
    };
  }

  if (percentage >= 60) {
    return {
      label: "Passed",
      accent: "#65d8ff",
    };
  }

  if (percentage >= 40) {
    return {
      label: "Practice",
      accent: "#ffbd59",
    };
  }

  return {
    label: "Retry",
    accent: "#ff817a",
  };
}

function formatAttemptDate(
  dateValue,
) {
  const date =
    new Date(dateValue);

  if (
    Number.isNaN(
      date.getTime(),
    )
  ) {
    return "Unknown date";
  }

  return new Intl.DateTimeFormat(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    },
  ).format(date);
}

export default QuizHistory;