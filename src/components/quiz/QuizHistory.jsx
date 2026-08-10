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
  FaBookOpen,
  FaCalendarAlt,
  FaCheckCircle,
  FaChevronDown,
  FaExclamationTriangle,
  FaFilter,
  FaHistory,
  FaRedoAlt,
  FaSearch,
  FaTimes,
  FaTrash,
  FaTrophy,
} from "react-icons/fa";

import {
  clearQuizHistory,
  deleteQuizAttempt,
  getQuizHistory,
} from "../../utils/quizStorage";

import {
  normalizeQuizHistory,
} from "../../utils/quizAnalytics";

/* =========================================================
   FILTER OPTIONS
========================================================= */

const difficultyOptions = [
  "All",
  "Easy",
  "Medium",
  "Hard",
  "Mixed",
];

const scoreOptions = [
  {
    value: "all",
    label: "All Scores",
  },
  {
    value: "excellent",
    label: "80% & Above",
  },
  {
    value: "good",
    label: "60% - 79%",
  },
  {
    value: "practice",
    label: "Below 60%",
  },
];

const sortOptions = [
  {
    value: "newest",
    label: "Newest First",
  },
  {
    value: "oldest",
    label: "Oldest First",
  },
  {
    value: "highest",
    label: "Highest Score",
  },
  {
    value: "lowest",
    label: "Lowest Score",
  },
];

/* =========================================================
   FORMAT DATE
========================================================= */

function formatAttemptDate(
  value,
) {
  if (!value) {
    return "Unknown date";
  }

  const date =
    new Date(value);

  if (
    Number.isNaN(
      date.getTime(),
    )
  ) {
    return "Unknown date";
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
   FORMAT TIME
========================================================= */

function formatAttemptTime(
  value,
) {
  if (!value) {
    return "";
  }

  const date =
    new Date(value);

  if (
    Number.isNaN(
      date.getTime(),
    )
  ) {
    return "";
  }

  return date.toLocaleTimeString(
    undefined,
    {
      hour: "2-digit",
      minute: "2-digit",
    },
  );
}

/* =========================================================
   SCORE DESIGN
========================================================= */

function getScoreStyle(
  accuracy,
) {
  if (accuracy >= 80) {
    return {
      text:
        "text-[#3f9d1e] dark:text-[#8dfb56]",

      border:
        "border-[#8dfb56]/25",

      background:
        "bg-[#8dfb56]/7",

      bar:
        "bg-[#8dfb56]",

      label: "Excellent",
    };
  }

  if (accuracy >= 60) {
    return {
      text:
        "text-[#c87a00] dark:text-[#ffbd59]",

      border:
        "border-[#ffbd59]/25",

      background:
        "bg-[#ffbd59]/8",

      bar:
        "bg-[#ffbd59]",

      label: "Good",
    };
  }

  return {
    text:
      "text-[#d94943] dark:text-[#ff817a]",

    border:
      "border-[#ff675f]/25",

    background:
      "bg-[#ff675f]/8",

    bar:
      "bg-[#ff675f]",

    label: "Keep Practicing",
  };
}

/* =========================================================
   HISTORY STAT
========================================================= */

function HistoryStat({
  icon: Icon,
  value,
  label,
}) {
  return (
    <div
      className="
        rounded-xl
        border
        border-[var(--border)]
        bg-[var(--panel-muted)]
        p-4
      "
    >
      <Icon
        className="
          text-[#4fb728]
          dark:text-[#8dfb56]
        "
      />

      <p
        className="
          mt-3
          text-xl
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
          text-[9px]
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
   MINI STAT
========================================================= */

function MiniStat({
  icon: Icon,
  value,
  label,
}) {
  return (
    <div
      className="
        rounded-xl
        border
        border-[var(--border)]
        bg-[var(--panel-muted)]
        p-3
      "
    >
      <Icon
        className="
          text-xs
          text-[var(--text-secondary)]
        "
      />

      <p
        className="
          mt-2
          text-sm
          font-black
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
          tracking-wider
          text-[var(--text-secondary)]
        "
      >
        {label}
      </p>
    </div>
  );
}

/* =========================================================
   ATTEMPT CARD
========================================================= */

function AttemptCard({
  attempt,
  index,
  onRetry,
  onDelete,
}) {
  const scoreStyle =
    getScoreStyle(
      attempt.accuracy,
    );

  const canRetry =
    typeof onRetry ===
    "function";

  const modeLabel =
    attempt.mode === "daily"
      ? "Daily"
      : "Normal";

  return (
    <motion.article
      layout
      initial={{
        opacity: 0,
        y: 18,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        scale: 0.97,
      }}
      transition={{
        duration: 0.3,

        delay:
          Math.min(
            index * 0.025,
            0.2,
          ),
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-2xl
        border
        border-[var(--border)]
        bg-[var(--panel-bg)]
        p-5
        shadow-[var(--shadow-small)]

        sm:p-6
      "
    >
      {/* Accent */}

      <div
        className={`
          absolute
          inset-x-0
          top-0
          h-[2px]

          ${scoreStyle.bar}
        `}
      />

      {/* =================================================
          HEADER
      ================================================= */}

      <div
        className="
          flex
          flex-col
          gap-4

          sm:flex-row
          sm:items-start
          sm:justify-between
        "
      >
        <div
          className="
            min-w-0
          "
        >
          <div
            className="
              flex
              flex-wrap
              items-center
              gap-2
            "
          >
            <span
              className={`
                rounded-lg
                border
                px-2.5
                py-1
                font-terminal
                text-[9px]
                font-black
                uppercase
                tracking-[0.1em]

                ${scoreStyle.border}
                ${scoreStyle.background}
                ${scoreStyle.text}
              `}
            >
              {scoreStyle.label}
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
              {attempt.difficulty}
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
              {modeLabel}
            </span>
          </div>

          <h3
            className="
              mt-3
              truncate
              text-xl
              font-black

              sm:text-2xl
            "
          >
            {attempt.category}
          </h3>

          <div
            className="
              mt-2
              flex
              flex-wrap
              items-center
              gap-x-4
              gap-y-2
              text-xs
              font-semibold
              text-[var(--text-secondary)]
            "
          >
            <span
              className="
                flex
                items-center
                gap-1.5
              "
            >
              <FaCalendarAlt />

              {formatAttemptDate(
                attempt.completedAt,
              )}
            </span>

            {formatAttemptTime(
              attempt.completedAt,
            ) && (
              <span>
                {formatAttemptTime(
                  attempt.completedAt,
                )}
              </span>
            )}
          </div>
        </div>

        {/* Accuracy */}

        <div
          className={`
            shrink-0
            rounded-xl
            border
            px-5
            py-3
            text-center

            ${scoreStyle.border}
            ${scoreStyle.background}
          `}
        >
          <p
            className={`
              text-2xl
              font-black

              ${scoreStyle.text}
            `}
          >
            {attempt.accuracy}%
          </p>

          <p
            className="
              mt-1
              font-terminal
              text-[9px]
              font-black
              uppercase
              tracking-wider
              text-[var(--text-secondary)]
            "
          >
            Accuracy
          </p>
        </div>
      </div>

      {/* =================================================
          SCORE PROGRESS
      ================================================= */}

      <div
        className="
          mt-5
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
              tracking-[0.1em]
              text-[var(--text-secondary)]
            "
          >
            Challenge result
          </span>

          <span
            className="
              text-xs
              font-black
            "
          >
            {attempt.correctAnswers}
            /
            {attempt.totalQuestions}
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
              width: 0,
            }}
            animate={{
              width: `${attempt.accuracy}%`,
            }}
            transition={{
              duration: 0.65,
            }}
            className={`
              h-full
              rounded-full

              ${scoreStyle.bar}
            `}
          />
        </div>
      </div>

      {/* =================================================
          STATS
      ================================================= */}

      <div
        className="
          mt-5
          grid
          grid-cols-2
          gap-2

          sm:grid-cols-4
        "
      >
        <MiniStat
          icon={FaCheckCircle}
          value={
            attempt.correctAnswers
          }
          label="Correct"
        />

        <MiniStat
          icon={FaTimes}
          value={
            attempt.wrongAnswers
          }
          label="Wrong"
        />

        <MiniStat
          icon={FaBookOpen}
          value={
            attempt.totalQuestions
          }
          label="Questions"
        />

        <MiniStat
          icon={FaHistory}
          value={modeLabel}
          label="Mode"
        />
      </div>

      {/* =================================================
          ACTIONS
      ================================================= */}

      <div
        className="
          mt-5
          flex
          flex-col
          gap-2
          border-t
          border-[var(--border)]
          pt-4

          sm:flex-row
          sm:items-center
          sm:justify-between
        "
      >
        {canRetry ? (
          <motion.button
            type="button"
            onClick={() =>
              onRetry(
                attempt.category,
              )
            }
            whileHover={{
              scale: 1.02,
            }}
            whileTap={{
              scale: 0.97,
            }}
            className="
              flex
              min-h-10
              items-center
              justify-center
              gap-2
              rounded-lg
              border
              border-[#8dfb56]/25
              bg-[#8dfb56]/7
              px-4
              font-terminal
              text-[10px]
              font-black
              uppercase
              tracking-[0.08em]
              text-[#3f9d1e]

              dark:text-[#8dfb56]
            "
          >
            <FaRedoAlt />

            Retry Challenge
          </motion.button>
        ) : (
          <div />
        )}

        <motion.button
          type="button"
          onClick={() =>
            onDelete(attempt)
          }
          whileHover={{
            scale: 1.02,
          }}
          whileTap={{
            scale: 0.97,
          }}
          className="
            flex
            min-h-10
            items-center
            justify-center
            gap-2
            rounded-lg
            border
            border-[#ff675f]/25
            bg-[#ff675f]/7
            px-4
            font-terminal
            text-[10px]
            font-black
            uppercase
            tracking-[0.08em]
            text-[#d94943]

            dark:text-[#ff817a]
          "
        >
          <FaTrash />

          Delete
        </motion.button>
      </div>
    </motion.article>
  );
}

/* =========================================================
   FILTER SELECT
========================================================= */

function FilterSelect({
  label,
  value,
  onChange,
  options,
}) {
  return (
    <label>
      <span
        className="
          mb-2
          flex
          items-center
          gap-2
          font-terminal
          text-[9px]
          font-black
          uppercase
          tracking-[0.1em]
          text-[var(--text-secondary)]
        "
      >
        <FaFilter />

        {label}
      </span>

      <select
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value,
          )
        }
        className="
          min-h-11
          w-full
          rounded-xl
          border
          border-[var(--border)]
          bg-[var(--panel-muted)]
          px-3
          text-sm
          font-bold
          text-[var(--text-primary)]
          outline-none
        "
      >
        {options.map(
          (option) => (
            <option
              key={option}
              value={option}
            >
              {option}
            </option>
          ),
        )}
      </select>
    </label>
  );
}

/* =========================================================
   CONFIRMATION MODAL
========================================================= */

function ConfirmationModal({
  open,
  action,
  onClose,
  onConfirm,
}) {
  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const handleKeyDown = (
      event,
    ) => {
      if (
        event.key === "Escape"
      ) {
        onClose();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [
    open,
    onClose,
  ]);

  if (!open || !action) {
    return null;
  }

  const clearingAll =
    action.type === "clear";

  return (
    <AnimatePresence>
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
        className="
          fixed
          inset-0
          z-[100]
          flex
          items-center
          justify-center
          bg-black/60
          p-4
          backdrop-blur-sm
        "
        onMouseDown={(
          event,
        ) => {
          if (
            event.target ===
            event.currentTarget
          ) {
            onClose();
          }
        }}
      >
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.94,
            y: 16,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.96,
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="history-confirm-title"
          className="
            w-full
            max-w-md
            rounded-2xl
            border
            border-[var(--border)]
            bg-[var(--panel-bg)]
            p-6
            shadow-2xl
          "
        >
          <div
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-xl
              border
              border-[#ff675f]/25
              bg-[#ff675f]/8
              text-[#d94943]

              dark:text-[#ff817a]
            "
          >
            <FaExclamationTriangle />
          </div>

          <p
            className="
              mt-5
              font-terminal
              text-[10px]
              font-black
              uppercase
              tracking-[0.14em]
              text-[#d94943]

              dark:text-[#ff817a]
            "
          >
            &gt; confirmation_required
          </p>

          <h3
            id="history-confirm-title"
            className="
              mt-2
              text-2xl
              font-black
              text-[var(--text-primary)]
            "
          >
            {clearingAll
              ? "Clear all quiz history?"
              : "Delete this attempt?"}
          </h3>

          <p
            className="
              mt-3
              text-sm
              leading-7
              text-[var(--text-secondary)]
            "
          >
            {clearingAll
              ? "Every saved quiz attempt in quiz-master-history will be permanently removed."
              : `The saved ${action.attempt?.category || "quiz"} attempt will be permanently removed from your history.`}
          </p>

          {!clearingAll &&
            action.attempt && (
              <div
                className="
                  mt-4
                  rounded-xl
                  border
                  border-[var(--border)]
                  bg-[var(--panel-muted)]
                  p-4
                "
              >
                <div
                  className="
                    flex
                    items-center
                    justify-between
                    gap-4
                  "
                >
                  <div>
                    <p
                      className="
                        font-black
                      "
                    >
                      {
                        action.attempt
                          .category
                      }
                    </p>

                    <p
                      className="
                        mt-1
                        text-xs
                        text-[var(--text-secondary)]
                      "
                    >
                      {
                        action.attempt
                          .difficulty
                      }{" "}
                      ·{" "}
                      {formatAttemptDate(
                        action.attempt
                          .completedAt,
                      )}
                    </p>
                  </div>

                  <p
                    className="
                      text-xl
                      font-black
                      text-[#4fb728]

                      dark:text-[#8dfb56]
                    "
                  >
                    {
                      action.attempt
                        .accuracy
                    }
                    %
                  </p>
                </div>
              </div>
            )}

          <div
            className="
              mt-6
              grid
              grid-cols-2
              gap-3
            "
          >
            <button
              type="button"
              onClick={onClose}
              className="
                min-h-11
                rounded-xl
                border
                border-[var(--border)]
                bg-[var(--panel-muted)]
                px-4
                font-terminal
                text-[10px]
                font-black
                uppercase
                tracking-[0.08em]
              "
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={onConfirm}
              className="
                min-h-11
                rounded-xl
                border
                border-[#ff675f]/30
                bg-[#ff675f]/10
                px-4
                font-terminal
                text-[10px]
                font-black
                uppercase
                tracking-[0.08em]
                text-[#d94943]

                dark:text-[#ff817a]
              "
            >
              {clearingAll
                ? "Clear All"
                : "Delete"}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* =========================================================
   QUIZ HISTORY
========================================================= */

function QuizHistory({
  refreshKey = 0,
  onRetry,
}) {
  /* =======================================================
     HISTORY
  ======================================================= */

  const [
    history,
    setHistory,
  ] = useState([]);

  /* =======================================================
     FILTER STATE
  ======================================================= */

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    category,
    setCategory,
  ] = useState("All");

  const [
    difficulty,
    setDifficulty,
  ] = useState("All");

  const [
    scoreFilter,
    setScoreFilter,
  ] = useState("all");

  const [
    sortBy,
    setSortBy,
  ] = useState("newest");

  const [
    visibleCount,
    setVisibleCount,
  ] = useState(6);

  /* =======================================================
     CONFIRMATION
  ======================================================= */

  const [
    confirmation,
    setConfirmation,
  ] = useState(null);

  /* =======================================================
     LOAD HISTORY
  ======================================================= */

  useEffect(() => {
    const storedHistory =
      getQuizHistory();

    setHistory(
      normalizeQuizHistory(
        storedHistory,
      ),
    );
  }, [refreshKey]);

  /* =======================================================
     CATEGORIES
  ======================================================= */

  const categories =
    useMemo(() => {
      return [
        "All",

        ...Array.from(
          new Set(
            history
              .map(
                (attempt) =>
                  attempt.category,
              )
              .filter(Boolean),
          ),
        ).sort(),
      ];
    }, [history]);

  /* =======================================================
     STATS
  ======================================================= */

  const stats =
    useMemo(() => {
      if (!history.length) {
        return {
          attempts: 0,
          best: 0,
          average: 0,
          questions: 0,
        };
      }

      const best =
        Math.max(
          ...history.map(
            (attempt) =>
              attempt.accuracy,
          ),
        );

      const average =
        Math.round(
          history.reduce(
            (
              total,
              attempt,
            ) =>
              total +
              attempt.accuracy,
            0,
          ) /
            history.length,
        );

      const totalQuestions =
        history.reduce(
          (
            total,
            attempt,
          ) =>
            total +
            attempt.totalQuestions,
          0,
        );

      return {
        attempts:
          history.length,

        best,

        average,

        questions:
          totalQuestions,
      };
    }, [history]);

  /* =======================================================
     FILTER HISTORY
  ======================================================= */

  const filteredHistory =
    useMemo(() => {
      const searchTerm =
        search
          .trim()
          .toLowerCase();

      let results =
        history.filter(
          (attempt) => {
            const matchesSearch =
              !searchTerm ||
              attempt.category
                ?.toLowerCase()
                .includes(
                  searchTerm,
                ) ||
              attempt.difficulty
                ?.toLowerCase()
                .includes(
                  searchTerm,
                ) ||
              attempt.mode
                ?.toLowerCase()
                .includes(
                  searchTerm,
                );

            const matchesCategory =
              category === "All" ||
              attempt.category ===
                category;

            const matchesDifficulty =
              difficulty ===
                "All" ||
              attempt.difficulty ===
                difficulty;

            let matchesScore =
              true;

            if (
              scoreFilter ===
              "excellent"
            ) {
              matchesScore =
                attempt.accuracy >=
                80;
            }

            if (
              scoreFilter ===
              "good"
            ) {
              matchesScore =
                attempt.accuracy >=
                  60 &&
                attempt.accuracy <
                  80;
            }

            if (
              scoreFilter ===
              "practice"
            ) {
              matchesScore =
                attempt.accuracy <
                60;
            }

            return (
              matchesSearch &&
              matchesCategory &&
              matchesDifficulty &&
              matchesScore
            );
          },
        );

      results = [
        ...results,
      ];

      if (
        sortBy === "newest"
      ) {
        results.sort(
          (a, b) =>
            b.timestamp -
            a.timestamp,
        );
      }

      if (
        sortBy === "oldest"
      ) {
        results.sort(
          (a, b) =>
            a.timestamp -
            b.timestamp,
        );
      }

      if (
        sortBy === "highest"
      ) {
        results.sort(
          (a, b) =>
            b.accuracy -
            a.accuracy,
        );
      }

      if (
        sortBy === "lowest"
      ) {
        results.sort(
          (a, b) =>
            a.accuracy -
            b.accuracy,
        );
      }

      return results;
    }, [
      history,
      search,
      category,
      difficulty,
      scoreFilter,
      sortBy,
    ]);

  /* =======================================================
     RESET VISIBLE COUNT
  ======================================================= */

  useEffect(() => {
    setVisibleCount(6);
  }, [
    search,
    category,
    difficulty,
    scoreFilter,
    sortBy,
  ]);

  /* =======================================================
     VISIBLE HISTORY
  ======================================================= */

  const visibleHistory =
    filteredHistory.slice(
      0,
      visibleCount,
    );

  const hasMore =
    visibleCount <
    filteredHistory.length;

  /* =======================================================
     ACTIVE FILTERS
  ======================================================= */

  const activeFilterCount = [
    search.trim() !== "",
    category !== "All",
    difficulty !== "All",
    scoreFilter !== "all",
  ].filter(Boolean).length;

  /* =======================================================
     RESET FILTERS
  ======================================================= */

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setDifficulty("All");
    setScoreFilter("all");
    setSortBy("newest");
    setVisibleCount(6);
  };

  /* =======================================================
     REQUEST DELETE
  ======================================================= */

  const handleRequestDelete = (
    attempt,
  ) => {
    setConfirmation({
      type: "delete",
      attempt,
    });
  };

  /* =======================================================
     REQUEST CLEAR
  ======================================================= */

  const handleRequestClear = () => {
    setConfirmation({
      type: "clear",
    });
  };

  /* =======================================================
     CLOSE CONFIRMATION
  ======================================================= */

  const handleCloseConfirmation =
    () => {
      setConfirmation(null);
    };

  /* =======================================================
     CONFIRM ACTION
  ======================================================= */

  const handleConfirmAction =
    () => {
      if (!confirmation) {
        return;
      }

      /* ===============================================
         DELETE ONE
      =============================================== */

      if (
        confirmation.type ===
        "delete"
      ) {
        const attemptId =
          confirmation.attempt
            ?.id;

        if (attemptId) {
          const updatedHistory =
            deleteQuizAttempt(
              attemptId,
            );

          setHistory(
            normalizeQuizHistory(
              updatedHistory,
            ),
          );
        }

        setConfirmation(
          null,
        );

        return;
      }

      /* ===============================================
         CLEAR ALL
      =============================================== */

      if (
        confirmation.type ===
        "clear"
      ) {
        clearQuizHistory();

        setHistory([]);

        resetFilters();

        setConfirmation(
          null,
        );
      }
    };

  /* =======================================================
     EMPTY HISTORY
  ======================================================= */

  if (!history.length) {
    return (
      <>
        <section
          className="
            mt-24
            rounded-2xl
            border
            border-[var(--border)]
            bg-[var(--panel-bg)]
            p-8
            text-center
            shadow-[var(--shadow-small)]

            sm:p-12
          "
        >
          <div
            className="
              mx-auto
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-xl
              border
              border-[#8dfb56]/20
              bg-[#8dfb56]/7
              text-xl
              text-[#4fb728]

              dark:text-[#8dfb56]
            "
          >
            <FaHistory />
          </div>

          <p
            className="
              mt-5
              font-terminal
              text-[10px]
              font-black
              uppercase
              tracking-[0.15em]
              text-[#4fb728]

              dark:text-[#8dfb56]
            "
          >
            &gt; history_empty
          </p>

          <h2
            className="
              mt-2
              text-2xl
              font-black
            "
          >
            No quiz history yet
          </h2>

          <p
            className="
              mx-auto
              mt-3
              max-w-lg
              text-sm
              leading-7
              text-[var(--text-secondary)]
            "
          >
            Complete your first
            challenge and QuizMaster
            will record the result,
            accuracy, category and
            difficulty here.
          </p>
        </section>

        <ConfirmationModal
          open={
            Boolean(
              confirmation,
            )
          }
          action={
            confirmation
          }
          onClose={
            handleCloseConfirmation
          }
          onConfirm={
            handleConfirmAction
          }
        />
      </>
    );
  }

  return (
    <>
      <section
        className="
          mt-24
        "
      >
        {/* =================================================
            HEADER
        ================================================= */}

        <div
          className="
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
              &gt; quiz_history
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
              Challenge history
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
              Search previous
              challenges, compare
              performance, retry
              topics or remove old
              attempts.
            </p>
          </div>

          <div
            className="
              flex
              flex-col
              gap-2

              sm:flex-row
            "
          >
            <div
              className="
                rounded-xl
                border
                border-[var(--border)]
                bg-[var(--panel-bg)]
                px-5
                py-3.5
                font-terminal
                text-xs
                font-black
                uppercase
                tracking-[0.1em]
                text-[var(--text-secondary)]
              "
            >
              {history.length}{" "}
              total attempts
            </div>

            <motion.button
              type="button"
              onClick={
                handleRequestClear
              }
              whileHover={{
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="
                flex
                min-h-11
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-[#ff675f]/25
                bg-[#ff675f]/7
                px-4
                font-terminal
                text-[10px]
                font-black
                uppercase
                tracking-[0.08em]
                text-[#d94943]

                dark:text-[#ff817a]
              "
            >
              <FaTrash />

              Clear History
            </motion.button>
          </div>
        </div>

        {/* =================================================
            OVERALL STATS
        ================================================= */}

        <div
          className="
            mt-7
            grid
            grid-cols-2
            gap-3

            lg:grid-cols-4
          "
        >
          <HistoryStat
            icon={FaHistory}
            value={
              stats.attempts
            }
            label="Attempts"
          />

          <HistoryStat
            icon={FaTrophy}
            value={`${stats.best}%`}
            label="Best Score"
          />

          <HistoryStat
            icon={
              FaCheckCircle
            }
            value={`${stats.average}%`}
            label="Average"
          />

          <HistoryStat
            icon={FaBookOpen}
            value={
              stats.questions
            }
            label="Questions"
          />
        </div>

        {/* =================================================
            FILTER PANEL
        ================================================= */}

        <div
          className="
            mt-6
            rounded-2xl
            border
            border-[var(--border)]
            bg-[var(--panel-bg)]
            p-4
            shadow-[var(--shadow-small)]

            sm:p-5
          "
        >
          <div
            className="
              grid
              gap-3

              lg:grid-cols-[minmax(0,1fr)_220px]
            "
          >
            <label
              className="
                relative
              "
            >
              <FaSearch
                className="
                  absolute
                  left-4
                  top-1/2
                  -translate-y-1/2
                  text-sm
                  text-[var(--text-secondary)]
                "
              />

              <input
                type="search"
                value={search}
                onChange={(
                  event,
                ) =>
                  setSearch(
                    event.target
                      .value,
                  )
                }
                placeholder="Search JavaScript, React, API..."
                className="
                  min-h-12
                  w-full
                  rounded-xl
                  border
                  border-[var(--border)]
                  bg-[var(--panel-muted)]
                  pl-11
                  pr-4
                  text-sm
                  font-semibold
                  text-[var(--text-primary)]
                  outline-none
                  transition

                  placeholder:text-[var(--text-secondary)]

                  focus:border-[#8dfb56]/50
                  focus:ring-4
                  focus:ring-[#8dfb56]/5
                "
              />
            </label>

            <select
              value={sortBy}
              onChange={(
                event,
              ) =>
                setSortBy(
                  event.target
                    .value,
                )
              }
              className="
                min-h-12
                rounded-xl
                border
                border-[var(--border)]
                bg-[var(--panel-muted)]
                px-4
                text-sm
                font-bold
                text-[var(--text-primary)]
                outline-none
              "
            >
              {sortOptions.map(
                (option) => (
                  <option
                    key={
                      option.value
                    }
                    value={
                      option.value
                    }
                  >
                    {
                      option.label
                    }
                  </option>
                ),
              )}
            </select>
          </div>

          {/* Filters */}

          <div
            className="
              mt-4
              grid
              gap-3
              border-t
              border-[var(--border)]
              pt-4

              md:grid-cols-3
            "
          >
            <FilterSelect
              label="Category"
              value={category}
              onChange={
                setCategory
              }
              options={
                categories
              }
            />

            <FilterSelect
              label="Difficulty"
              value={
                difficulty
              }
              onChange={
                setDifficulty
              }
              options={
                difficultyOptions
              }
            />

            <label>
              <span
                className="
                  mb-2
                  flex
                  items-center
                  gap-2
                  font-terminal
                  text-[9px]
                  font-black
                  uppercase
                  tracking-[0.1em]
                  text-[var(--text-secondary)]
                "
              >
                <FaFilter />

                Score
              </span>

              <select
                value={
                  scoreFilter
                }
                onChange={(
                  event,
                ) =>
                  setScoreFilter(
                    event.target
                      .value,
                  )
                }
                className="
                  min-h-11
                  w-full
                  rounded-xl
                  border
                  border-[var(--border)]
                  bg-[var(--panel-muted)]
                  px-3
                  text-sm
                  font-bold
                  text-[var(--text-primary)]
                  outline-none
                "
              >
                {scoreOptions.map(
                  (option) => (
                    <option
                      key={
                        option.value
                      }
                      value={
                        option.value
                      }
                    >
                      {
                        option.label
                      }
                    </option>
                  ),
                )}
              </select>
            </label>
          </div>

          {/* Active filters */}

          {activeFilterCount >
            0 && (
            <div
              className="
                mt-4
                flex
                flex-wrap
                items-center
                justify-between
                gap-3
                border-t
                border-[var(--border)]
                pt-4
              "
            >
              <p
                className="
                  text-xs
                  font-semibold
                  text-[var(--text-secondary)]
                "
              >
                {
                  activeFilterCount
                }{" "}
                active{" "}
                {activeFilterCount ===
                1
                  ? "filter"
                  : "filters"}
              </p>

              <button
                type="button"
                onClick={
                  resetFilters
                }
                className="
                  flex
                  items-center
                  gap-2
                  font-terminal
                  text-[10px]
                  font-black
                  uppercase
                  tracking-wider
                  text-[#4fb728]

                  dark:text-[#8dfb56]
                "
              >
                <FaTimes />

                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* =================================================
            RESULT COUNT
        ================================================= */}

        <div
          className="
            mt-6
            flex
            items-center
            justify-between
            gap-4
          "
        >
          <p
            className="
              font-terminal
              text-[10px]
              font-black
              uppercase
              tracking-[0.12em]
              text-[var(--text-secondary)]
            "
          >
            &gt;{" "}
            {
              filteredHistory.length
            }{" "}
            results_found
          </p>
        </div>

        {/* =================================================
            HISTORY CARDS
        ================================================= */}

        {filteredHistory.length >
        0 ? (
          <motion.div
            layout
            className="
              mt-4
              grid
              gap-4

              xl:grid-cols-2
            "
          >
            <AnimatePresence
              mode="popLayout"
            >
              {visibleHistory.map(
                (
                  attempt,
                  index,
                ) => (
                  <AttemptCard
                    key={
                      attempt.id
                    }
                    attempt={
                      attempt
                    }
                    index={index}
                    onRetry={
                      onRetry
                    }
                    onDelete={
                      handleRequestDelete
                    }
                  />
                ),
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            className="
              mt-4
              rounded-2xl
              border
              border-dashed
              border-[var(--border)]
              bg-[var(--panel-bg)]
              p-10
              text-center
            "
          >
            <FaSearch
              className="
                mx-auto
                text-xl
                text-[#4fb728]

                dark:text-[#8dfb56]
              "
            />

            <h3
              className="
                mt-4
                text-xl
                font-black
              "
            >
              No matching
              attempts
            </h3>

            <p
              className="
                mt-2
                text-sm
                text-[var(--text-secondary)]
              "
            >
              Try changing your
              search or filters.
            </p>

            <button
              type="button"
              onClick={
                resetFilters
              }
              className="
                mt-5
                rounded-lg
                border
                border-[#8dfb56]/25
                bg-[#8dfb56]/7
                px-4
                py-2.5
                font-terminal
                text-[10px]
                font-black
                uppercase
                tracking-wider
                text-[#4fb728]

                dark:text-[#8dfb56]
              "
            >
              Reset Filters
            </button>
          </motion.div>
        )}

        {/* =================================================
            SHOW MORE
        ================================================= */}

        {hasMore && (
          <div
            className="
              mt-6
              text-center
            "
          >
            <motion.button
              type="button"
              onClick={() =>
                setVisibleCount(
                  (
                    current,
                  ) =>
                    current + 6,
                )
              }
              whileHover={{
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="
                inline-flex
                min-h-11
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-[var(--border)]
                bg-[var(--panel-bg)]
                px-6
                font-terminal
                text-[10px]
                font-black
                uppercase
                tracking-[0.1em]
                text-[var(--text-primary)]
                shadow-[var(--shadow-small)]
              "
            >
              Show More

              <FaChevronDown />
            </motion.button>

            <p
              className="
                mt-3
                text-xs
                text-[var(--text-secondary)]
              "
            >
              Showing{" "}
              {
                visibleHistory.length
              }{" "}
              of{" "}
              {
                filteredHistory.length
              }{" "}
              attempts
            </p>
          </div>
        )}
      </section>

      {/* ===================================================
          CONFIRMATION MODAL
      =================================================== */}

      <ConfirmationModal
        open={
          Boolean(
            confirmation,
          )
        }
        action={
          confirmation
        }
        onClose={
          handleCloseConfirmation
        }
        onConfirm={
          handleConfirmAction
        }
      />
    </>
  );
}

export default QuizHistory;