import {
  useMemo,
  useState,
} from "react";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  FaBookOpen,
  FaCheck,
  FaCheckCircle,
  FaCode,
  FaExclamationTriangle,
  FaFilter,
  FaGraduationCap,
  FaLightbulb,
  FaRedo,
  FaTimes,
} from "react-icons/fa";

import {
  getQuestionLearningData,
} from "../../utils/questionLearning";

/* =========================================================
   FILTERS
========================================================= */

const filters = [
  {
    id: "all",
    label: "All",
  },
  {
    id: "correct",
    label: "Correct",
  },
  {
    id: "wrong",
    label: "Wrong",
  },
  {
    id: "skipped",
    label: "Skipped",
  },
];

/* =========================================================
   GET ANSWER STATUS
========================================================= */

function getAnswerStatus(
  answer,
) {
  if (
    answer?.selectedAnswer ===
      null ||
    answer?.selectedAnswer ===
      undefined ||
    answer?.selectedAnswer ===
      ""
  ) {
    return "skipped";
  }

  if (
    answer?.isCorrect
  ) {
    return "correct";
  }

  return "wrong";
}

/* =========================================================
   STATUS DESIGN
========================================================= */

function getStatusDesign(
  status,
) {
  if (
    status === "correct"
  ) {
    return {
      label: "Correct",

      icon: FaCheck,

      border:
        "border-[#38d890]/25",

      background:
        "bg-[#38d890]/[0.045]",

      iconBackground:
        "bg-[#38d890]/10",

      text:
        "text-[#38d890]",
    };
  }

  if (
    status === "wrong"
  ) {
    return {
      label:
        "Incorrect",

      icon: FaTimes,

      border:
        "border-[#ff675f]/25",

      background:
        "bg-[#ff675f]/[0.045]",

      iconBackground:
        "bg-[#ff675f]/10",

      text:
        "text-[#ff817a]",
    };
  }

  return {
    label:
      "Skipped",

    icon:
      FaExclamationTriangle,

    border:
      "border-[#ffbd59]/25",

    background:
      "bg-[#ffbd59]/[0.045]",

    iconBackground:
      "bg-[#ffbd59]/10",

    text:
      "text-[#ffbd59]",
  };
}

/* =========================================================
   SUMMARY
========================================================= */

function SummaryCard({
  value,
  label,
  accent,
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4 text-center">
      <p
        className="font-terminal text-2xl font-black"
        style={{
          color: accent,
        }}
      >
        {value}
      </p>

      <p className="mt-2 font-terminal text-[8px] font-black uppercase tracking-[0.12em] text-slate-600">
        {label}
      </p>
    </div>
  );
}

/* =========================================================
   REVIEW CARD
========================================================= */

function ReviewCard({
  answer,
  index,
}) {
  const status =
    getAnswerStatus(
      answer,
    );

  const design =
    getStatusDesign(
      status,
    );

  const StatusIcon =
    design.icon;

  /* =======================================================
     PHASE 13 LEARNING DATA
  ======================================================= */

  const learning =
    useMemo(
      () =>
        getQuestionLearningData({
          question:
            answer?.question,

          correctAnswer:
            answer
              ?.correctAnswer,

          explanation:
            answer
              ?.explanation,

          learningNote:
            answer
              ?.learningNote,

          concept:
            answer?.concept,
        }),
      [answer],
    );

  return (
    <motion.article
      layout
      initial={{
        opacity: 0,
        y: 14,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        scale: 0.98,
      }}
      transition={{
        duration: 0.25,
      }}
      className={`
        overflow-hidden
        rounded-2xl
        border
        ${design.border}
        ${design.background}
      `}
    >
      {/* =================================================
          HEADER
      ================================================= */}

      <div className="flex flex-col gap-4 border-b border-white/10 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-5">
        <div className="flex min-w-0 items-start gap-3">
          <div
            className={`
              flex
              h-10
              w-10
              shrink-0
              items-center
              justify-center
              rounded-xl
              ${design.iconBackground}
              ${design.text}
            `}
          >
            <StatusIcon />
          </div>

          <div className="min-w-0">
            <p className="font-terminal text-[9px] font-black uppercase tracking-[0.12em] text-slate-600">
              question_
              {index + 1}
            </p>

            <h3 className="mt-2 text-base font-black leading-7 text-white sm:text-lg">
              {
                answer.question
              }
            </h3>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          {answer?.difficulty && (
            <span className="rounded-lg border border-[#c8a5ff]/20 bg-[#c8a5ff]/7 px-2.5 py-1.5 font-terminal text-[8px] font-black uppercase tracking-[0.08em] text-[#c8a5ff]">
              {
                answer.difficulty
              }
            </span>
          )}

          <span
            className={`
              rounded-lg
              border
              px-2.5
              py-1.5
              font-terminal
              text-[8px]
              font-black
              uppercase
              tracking-[0.08em]
              ${design.border}
              ${design.text}
            `}
          >
            {design.label}
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        {/* =================================================
            CONCEPT
        ================================================= */}

        <div className="mb-4 flex items-center gap-2">
          <FaGraduationCap className="text-[#c8a5ff]" />

          <p className="font-terminal text-[9px] font-black uppercase tracking-[0.1em] text-[#c8a5ff]">
            Concept:{" "}
            {learning.concept}
          </p>
        </div>

        {/* =================================================
            ANSWERS
        ================================================= */}

        <div className="grid gap-3 md:grid-cols-2">
          {/* User Answer */}

          <div
            className={`
              rounded-xl
              border
              p-4

              ${
                status ===
                "correct"
                  ? "border-[#38d890]/20 bg-[#38d890]/5"
                  : status ===
                      "wrong"
                    ? "border-[#ff675f]/20 bg-[#ff675f]/5"
                    : "border-[#ffbd59]/20 bg-[#ffbd59]/5"
              }
            `}
          >
            <p className="font-terminal text-[8px] font-black uppercase tracking-[0.12em] text-slate-600">
              your_answer
            </p>

            <div className="mt-3 flex items-start gap-2">
              {status ===
              "correct" ? (
                <FaCheckCircle className="mt-1 shrink-0 text-[#38d890]" />
              ) : status ===
                "wrong" ? (
                <FaTimes className="mt-1 shrink-0 text-[#ff817a]" />
              ) : (
                <FaExclamationTriangle className="mt-1 shrink-0 text-[#ffbd59]" />
              )}

              <p
                className={`text-sm font-bold leading-6 ${
                  status ===
                  "correct"
                    ? "text-[#38d890]"
                    : status ===
                        "wrong"
                      ? "text-[#ff817a]"
                      : "text-[#ffbd59]"
                }`}
              >
                {status ===
                "skipped"
                  ? "No answer submitted"
                  : answer.selectedAnswer}
              </p>
            </div>
          </div>

          {/* Correct Answer */}

          <div className="rounded-xl border border-[#38d890]/20 bg-[#38d890]/5 p-4">
            <p className="font-terminal text-[8px] font-black uppercase tracking-[0.12em] text-slate-600">
              correct_answer
            </p>

            <div className="mt-3 flex items-start gap-2">
              <FaCheck className="mt-1 shrink-0 text-[#38d890]" />

              <p className="text-sm font-bold leading-6 text-[#38d890]">
                {
                  answer.correctAnswer
                }
              </p>
            </div>
          </div>
        </div>

        {/* =================================================
            EXPLANATION
        ================================================= */}

        <div className="mt-4 rounded-xl border border-[#65d8ff]/20 bg-[#65d8ff]/[0.045] p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#65d8ff]/10">
              <FaLightbulb className="text-[#65d8ff]" />
            </div>

            <div>
              <p className="font-terminal text-[8px] font-black uppercase tracking-[0.12em] text-[#65d8ff]">
                why_this_is_correct
              </p>

              <p className="mt-2 text-xs leading-6 text-slate-300">
                {
                  learning.explanation
                }
              </p>
            </div>
          </div>
        </div>

        {/* =================================================
            LEARNING NOTE
        ================================================= */}

        <div className="mt-3 rounded-xl border border-[#ffbd59]/20 bg-[#ffbd59]/[0.04] p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ffbd59]/10">
              <FaBookOpen className="text-[#ffbd59]" />
            </div>

            <div>
              <p className="font-terminal text-[8px] font-black uppercase tracking-[0.12em] text-[#ffbd59]">
                learning_note
              </p>

              <p className="mt-2 text-xs leading-6 text-slate-400">
                {
                  learning.learningNote
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* =========================================================
   ANSWER REVIEW
========================================================= */

function AnswerReview({
  answers = [],
  onPracticeMistakes,
}) {
  const [
    activeFilter,
    setActiveFilter,
  ] =
    useState("all");

  /* =======================================================
     NORMALIZE
  ======================================================= */

  const normalizedAnswers =
    useMemo(() => {
      return Array.isArray(
        answers,
      )
        ? answers
        : [];
    }, [answers]);

  /* =======================================================
     STATISTICS
  ======================================================= */

  const stats =
    useMemo(() => {
      const correct =
        normalizedAnswers.filter(
          (answer) =>
            getAnswerStatus(
              answer,
            ) ===
            "correct",
        ).length;

      const wrong =
        normalizedAnswers.filter(
          (answer) =>
            getAnswerStatus(
              answer,
            ) ===
            "wrong",
        ).length;

      const skipped =
        normalizedAnswers.filter(
          (answer) =>
            getAnswerStatus(
              answer,
            ) ===
            "skipped",
        ).length;

      const total =
        normalizedAnswers.length;

      const accuracy =
        total > 0
          ? Math.round(
              (correct /
                total) *
                100,
            )
          : 0;

      return {
        correct,

        wrong,

        skipped,

        total,

        accuracy,

        mistakes:
          wrong +
          skipped,
      };
    }, [
      normalizedAnswers,
    ]);

  /* =======================================================
     FILTER
  ======================================================= */

  const filteredAnswers =
    useMemo(() => {
      if (
        activeFilter ===
        "all"
      ) {
        return normalizedAnswers;
      }

      return normalizedAnswers.filter(
        (answer) =>
          getAnswerStatus(
            answer,
          ) ===
          activeFilter,
      );
    }, [
      activeFilter,
      normalizedAnswers,
    ]);

  /* =======================================================
     FILTER COUNT
  ======================================================= */

  const getFilterCount = (
    filter,
  ) => {
    if (
      filter === "all"
    ) {
      return stats.total;
    }

    if (
      filter ===
      "correct"
    ) {
      return stats.correct;
    }

    if (
      filter === "wrong"
    ) {
      return stats.wrong;
    }

    return stats.skipped;
  };

  /* =======================================================
     EMPTY
  ======================================================= */

  if (
    normalizedAnswers.length ===
    0
  ) {
    return (
      <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.02] p-8 text-center">
        <FaBookOpen className="mx-auto text-2xl text-slate-600" />

        <p className="mt-4 font-terminal text-[10px] font-black uppercase tracking-[0.12em] text-slate-600">
          review_data_empty
        </p>

        <h3 className="mt-2 text-xl font-black text-white">
          No answers to review
        </h3>
      </div>
    );
  }

  return (
    <div>
      {/* =================================================
          HEADER
      ================================================= */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-terminal text-[10px] font-black uppercase tracking-[0.16em] text-[#65d8ff]">
            &gt; answer_review
          </p>

          <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
            Learn from your
            session
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
            Review your answers,
            understand why the
            correct option works,
            study the learning
            notes and practice
            mistakes again.
          </p>
        </div>

        <div className="rounded-xl border border-[#8dfb56]/20 bg-[#8dfb56]/5 px-4 py-3 text-right">
          <p className="font-terminal text-[8px] font-black uppercase tracking-[0.12em] text-slate-600">
            session_accuracy
          </p>

          <p className="mt-1 font-terminal text-2xl font-black text-[#8dfb56]">
            {stats.accuracy}%
          </p>
        </div>
      </div>

      {/* =================================================
          SUMMARY
      ================================================= */}

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <SummaryCard
          value={
            stats.total
          }
          label="Questions"
          accent="#65d8ff"
        />

        <SummaryCard
          value={
            stats.correct
          }
          label="Correct"
          accent="#38d890"
        />

        <SummaryCard
          value={
            stats.wrong
          }
          label="Wrong"
          accent="#ff817a"
        />

        <SummaryCard
          value={
            stats.skipped
          }
          label="Skipped"
          accent="#ffbd59"
        />
      </div>

      {/* =================================================
          FILTERS
      ================================================= */}

      <div className="mt-6 flex flex-col gap-4 border-y border-white/10 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {filters.map(
            (filter) => {
              const selected =
                activeFilter ===
                filter.id;

              return (
                <button
                  key={
                    filter.id
                  }
                  type="button"
                  onClick={() =>
                    setActiveFilter(
                      filter.id,
                    )
                  }
                  className={`
                    flex
                    min-h-10
                    shrink-0
                    items-center
                    gap-2
                    rounded-xl
                    border
                    px-4
                    font-terminal
                    text-[9px]
                    font-black
                    uppercase
                    tracking-[0.08em]
                    transition

                    ${
                      selected
                        ? `
                          border-[#65d8ff]/40
                          bg-[#65d8ff]/10
                          text-[#65d8ff]
                        `
                        : `
                          border-white/10
                          bg-white/[0.025]
                          text-slate-500
                          hover:border-white/20
                          hover:text-slate-300
                        `
                    }
                  `}
                >
                  <FaFilter />

                  {
                    filter.label
                  }

                  <span
                    className={`
                      rounded-md
                      px-1.5
                      py-0.5

                      ${
                        selected
                          ? "bg-[#65d8ff]/15"
                          : "bg-white/5"
                      }
                    `}
                  >
                    {getFilterCount(
                      filter.id,
                    )}
                  </span>
                </button>
              );
            },
          )}
        </div>

        {stats.mistakes >
          0 &&
          typeof onPracticeMistakes ===
            "function" && (
            <motion.button
              type="button"
              onClick={
                onPracticeMistakes
              }
              whileHover={{
                scale:
                  1.02,
              }}
              whileTap={{
                scale:
                  0.97,
              }}
              className="flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-[#ffbd59]/30 bg-[#ffbd59]/8 px-4 font-terminal text-[9px] font-black uppercase tracking-[0.08em] text-[#ffbd59]"
            >
              <FaRedo />

              Practice{" "}
              {
                stats.mistakes
              }{" "}
              Mistake
              {stats.mistakes ===
              1
                ? ""
                : "s"}
            </motion.button>
          )}
      </div>

      {/* =================================================
          PERFECT
      ================================================= */}

      {stats.mistakes ===
        0 && (
        <div className="mt-5 rounded-xl border border-[#38d890]/25 bg-[#38d890]/5 p-5 text-center">
          <FaCheckCircle className="mx-auto text-2xl text-[#38d890]" />

          <p className="mt-3 font-terminal text-[9px] font-black uppercase tracking-[0.12em] text-[#38d890]">
            no_mistakes_detected
          </p>

          <p className="mt-2 text-sm font-black text-white">
            Perfect review —
            every answer was
            correct.
          </p>
        </div>
      )}

      {/* =================================================
          COUNT
      ================================================= */}

      <p className="mt-5 font-terminal text-[9px] font-black uppercase tracking-[0.12em] text-slate-600">
        &gt; showing_
        {
          filteredAnswers.length
        }
        _of_
        {stats.total}
      </p>

      {/* =================================================
          CARDS
      ================================================= */}

      <motion.div
        layout
        className="mt-4 space-y-4"
      >
        <AnimatePresence
          mode="popLayout"
        >
          {filteredAnswers.map(
            (
              answer,
              index,
            ) => (
              <ReviewCard
                key={
                  answer.questionId ||
                  `${answer.question}-${index}`
                }
                answer={
                  answer
                }
                index={
                  index
                }
              />
            ),
          )}
        </AnimatePresence>
      </motion.div>

      {/* =================================================
          EMPTY FILTER
      ================================================= */}

      {filteredAnswers.length ===
        0 && (
        <div className="mt-4 rounded-xl border border-dashed border-white/10 bg-white/[0.02] p-8 text-center">
          <FaCode className="mx-auto text-xl text-slate-600" />

          <p className="mt-3 text-sm font-black text-slate-300">
            No answers in this
            filter.
          </p>
        </div>
      )}
    </div>
  );
}

export default AnswerReview;