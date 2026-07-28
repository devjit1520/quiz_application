import {
  useMemo,
  useState,
} from "react";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  FaCheck,
  FaChevronDown,
  FaCode,
  FaFilter,
  FaTerminal,
  FaTimes,
} from "react-icons/fa";

const filterOptions = [
  {
    value: "all",
    label: "All answers",
  },
  {
    value: "correct",
    label: "Correct only",
  },
  {
    value: "incorrect",
    label: "Incorrect only",
  },
  {
    value: "skipped",
    label: "Skipped only",
  },
];

function AnswerReview({
  answers = [],
}) {
  const [filter, setFilter] =
    useState("all");

  const [
    filterMenuOpen,
    setFilterMenuOpen,
  ] = useState(false);

  const statistics = useMemo(
    () =>
      calculateReviewStats(
        answers,
      ),
    [answers],
  );

  const filteredAnswers =
    useMemo(() => {
      if (filter === "all") {
        return answers;
      }

      if (filter === "correct") {
        return answers.filter(
          (answer) =>
            answer.isCorrect,
        );
      }

      if (filter === "incorrect") {
        return answers.filter(
          (answer) =>
            answer.selectedAnswer !==
              null &&
            answer.selectedAnswer !==
              undefined &&
            !answer.isCorrect,
        );
      }

      if (filter === "skipped") {
        return answers.filter(
          (answer) =>
            answer.selectedAnswer ===
              null ||
            answer.selectedAnswer ===
              undefined,
        );
      }

      return answers;
    }, [answers, filter]);

  const selectedFilter =
    filterOptions.find(
      (option) =>
        option.value === filter,
    ) || filterOptions[0];

  if (answers.length === 0) {
    return <EmptyReview />;
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col gap-5 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="flex items-center gap-2 font-terminal text-[10px] font-black uppercase tracking-[0.16em] text-[#8dfb56]">
            <FaTerminal />

            answer_review.log
          </p>

          <h2 className="mt-3 text-2xl font-black text-white sm:text-3xl">
            Answer inspection
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
            Compare your submitted answers
            with the correct values and review
            questions that need more practice.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <ReviewSummary
            label="Correct"
            value={
              statistics.correct
            }
            accent="#38d890"
          />

          <ReviewSummary
            label="Incorrect"
            value={
              statistics.incorrect
            }
            accent="#ff817a"
          />

          <ReviewSummary
            label="Skipped"
            value={
              statistics.skipped
            }
            accent="#ffbd59"
          />
        </div>
      </div>

      {/* Toolbar */}
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-terminal text-xs font-bold text-slate-500">
          &gt; displaying{" "}
          <span className="text-[#8dfb56]">
            {
              filteredAnswers.length
            }
          </span>{" "}
          of{" "}
          <span className="text-white">
            {answers.length}
          </span>{" "}
          records
        </p>

        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setFilterMenuOpen(
                (previous) =>
                  !previous,
              )
            }
            className="flex min-w-48 items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 font-terminal text-xs font-black uppercase tracking-[0.08em] text-slate-300 transition hover:border-[#65d8ff]/30 hover:text-[#65d8ff]"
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
      </div>

      {/* Answer records */}
      {filteredAnswers.length ===
      0 ? (
        <NoFilteredAnswers />
      ) : (
        <div className="mt-6 space-y-4">
          {filteredAnswers.map(
            (
              answer,
              index,
            ) => (
              <AnswerRecord
                key={
                  answer.questionId ||
                  `${answer.question}-${index}`
                }
                answer={answer}
                index={index}
              />
            ),
          )}
        </div>
      )}
    </div>
  );
}

function AnswerRecord({
  answer,
  index,
}) {
  const skipped =
    answer.selectedAnswer ===
      null ||
    answer.selectedAnswer ===
      undefined;

  const status = skipped
    ? {
        label: "Skipped",
        command:
          "no_answer_received",
        accent: "#ffbd59",
        icon: FaTerminal,
      }
    : answer.isCorrect
      ? {
          label: "Correct",
          command:
            "answer_validated",
          accent: "#38d890",
          icon: FaCheck,
        }
      : {
          label: "Incorrect",
          command:
            "answer_rejected",
          accent: "#ff817a",
          icon: FaTimes,
        };

  const StatusIcon =
    status.icon;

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
      className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.025]"
    >
      <div
        className="absolute inset-y-0 left-0 w-[3px]"
        style={{
          backgroundColor:
            status.accent,
        }}
      />

      <div className="p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border"
              style={{
                borderColor: `${status.accent}40`,
                backgroundColor: `${status.accent}12`,
                color:
                  status.accent,
              }}
            >
              <StatusIcon />
            </div>

            <div className="min-w-0">
              <p className="font-terminal text-[9px] font-black uppercase tracking-[0.12em] text-slate-600">
                &gt; question_
                {index + 1}
              </p>

              <h3 className="mt-2 text-base font-black leading-7 text-white sm:text-lg">
                {answer.question}
              </h3>
            </div>
          </div>

          <span
            className="shrink-0 rounded-lg border px-3 py-1.5 font-terminal text-[9px] font-black uppercase tracking-[0.1em]"
            style={{
              borderColor: `${status.accent}35`,
              backgroundColor: `${status.accent}10`,
              color:
                status.accent,
            }}
          >
            {status.label}
          </span>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <AnswerValue
            label="Your answer"
            value={
              skipped
                ? "No answer submitted"
                : answer.selectedAnswer
            }
            accent={
              answer.isCorrect
                ? "#38d890"
                : skipped
                  ? "#ffbd59"
                  : "#ff817a"
            }
            valid={
              answer.isCorrect
            }
          />

          <AnswerValue
            label="Correct answer"
            value={
              answer.correctAnswer
            }
            accent="#38d890"
            valid
          />
        </div>

        <div
          className="mt-5 rounded-lg border px-4 py-3 font-terminal text-[10px] font-bold leading-6"
          style={{
            borderColor: `${status.accent}25`,
            backgroundColor: `${status.accent}08`,
            color:
              status.accent,
          }}
        >
          &gt; {status.command}
        </div>
      </div>
    </motion.article>
  );
}

function AnswerValue({
  label,
  value,
  accent,
  valid = false,
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/20 p-4">
      <p className="font-terminal text-[9px] font-black uppercase tracking-[0.1em] text-slate-600">
        {label}
      </p>

      <div className="mt-3 flex items-start gap-3">
        <div
          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-[10px]"
          style={{
            borderColor: `${accent}35`,
            backgroundColor: `${accent}10`,
            color: accent,
          }}
        >
          {valid ? (
            <FaCheck />
          ) : (
            <FaTimes />
          )}
        </div>

        <p
          className="break-words text-sm font-bold leading-6"
          style={{
            color: accent,
          }}
        >
          {String(
            value ||
              "No value",
          )}
        </p>
      </div>
    </div>
  );
}

function ReviewSummary({
  label,
  value,
  accent,
}) {
  return (
    <div className="min-w-20 rounded-xl border border-white/10 bg-white/[0.025] px-3 py-3 text-center">
      <p
        className="font-terminal text-xl font-black"
        style={{
          color: accent,
        }}
      >
        {value}
      </p>

      <p className="mt-1 font-terminal text-[8px] font-black uppercase tracking-[0.1em] text-slate-600">
        {label}
      </p>
    </div>
  );
}

function EmptyReview() {
  return (
    <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.025] px-6 py-12 text-center">
      <FaCode className="mx-auto text-3xl text-slate-600" />

      <p className="mt-4 font-terminal text-xs font-black uppercase tracking-[0.14em] text-slate-600">
        review_data_missing
      </p>

      <h3 className="mt-3 text-xl font-black text-white">
        No answers available
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        Answer records could not be
        generated for this session.
      </p>
    </div>
  );
}

function NoFilteredAnswers() {
  return (
    <div className="mt-6 rounded-xl border border-dashed border-white/10 bg-white/[0.025] px-6 py-10 text-center">
      <FaFilter className="mx-auto text-2xl text-slate-600" />

      <h3 className="mt-4 text-lg font-black text-white">
        No matching answers
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        Select another review filter to
        display answer records.
      </p>
    </div>
  );
}

function calculateReviewStats(
  answers,
) {
  return answers.reduce(
    (statistics, answer) => {
      const skipped =
        answer.selectedAnswer ===
          null ||
        answer.selectedAnswer ===
          undefined;

      if (skipped) {
        statistics.skipped += 1;
      } else if (
        answer.isCorrect
      ) {
        statistics.correct += 1;
      } else {
        statistics.incorrect += 1;
      }

      return statistics;
    },
    {
      correct: 0,
      incorrect: 0,
      skipped: 0,
    },
  );
}

export default AnswerReview;