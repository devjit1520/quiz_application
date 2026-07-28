import { motion } from "framer-motion";

import {
  FaCheck,
  FaClock,
  FaTimes,
} from "react-icons/fa";

function AnswerReview({
  answers = [],
}) {
  if (answers.length === 0) {
    return null;
  }

  return (
    <section className="mt-8 text-left">
      <div className="mb-5">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
          Performance details
        </p>

        <h2 className="mt-2 text-2xl font-black text-slate-900 dark:text-white">
          Review your answers
        </h2>
      </div>

      <div className="space-y-4">
        {answers.map(
          (answer, index) => (
            <ReviewItem
              key={`${answer.question}-${index}`}
              answer={answer}
              index={index}
            />
          ),
        )}
      </div>
    </section>
  );
}

function ReviewItem({
  answer,
  index,
}) {
  const isUnanswered =
    !answer.selectedAnswer;

  const isCorrect =
    answer.selectedAnswer ===
    answer.correctAnswer;

  let statusDesign = {
    icon: FaTimes,

    label: "Incorrect",

    iconClass:
      "bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400",

    badgeClass:
      "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400",

    borderClass:
      "border-red-200 dark:border-red-500/20",
  };

  if (isCorrect) {
    statusDesign = {
      icon: FaCheck,

      label: "Correct",

      iconClass:
        "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",

      badgeClass:
        "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",

      borderClass:
        "border-emerald-200 dark:border-emerald-500/20",
    };
  }

  if (isUnanswered) {
    statusDesign = {
      icon: FaClock,

      label: "Time expired",

      iconClass:
        "bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",

      badgeClass:
        "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",

      borderClass:
        "border-amber-200 dark:border-amber-500/20",
    };
  }

  const StatusIcon =
    statusDesign.icon;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: index * 0.06,
      }}
      className={`rounded-2xl border bg-white p-5 shadow-sm dark:bg-white/5 ${statusDesign.borderClass}`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${statusDesign.iconClass}`}
        >
          <StatusIcon />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <h3 className="font-black leading-6 text-slate-900 dark:text-white">
              {index + 1}.{" "}
              {answer.question}
            </h3>

            <span
              className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-bold ${statusDesign.badgeClass}`}
            >
              {statusDesign.label}
            </span>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <AnswerValue
              label="Your answer"
              value={
                answer.selectedAnswer ||
                "Not answered"
              }
              type={
                isCorrect
                  ? "correct"
                  : isUnanswered
                    ? "unanswered"
                    : "wrong"
              }
            />

            <AnswerValue
              label="Correct answer"
              value={
                answer.correctAnswer
              }
              type="correct"
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function AnswerValue({
  label,
  value,
  type,
}) {
  const styles = {
    correct:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300",

    wrong:
      "border-red-200 bg-red-50 text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300",

    unanswered:
      "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300",
  };

  return (
    <div
      className={`rounded-xl border p-3 ${styles[type]}`}
    >
      <p className="text-xs font-bold uppercase tracking-wide opacity-70">
        {label}
      </p>

      <p className="mt-1 text-sm font-bold">
        {value}
      </p>
    </div>
  );
}

export default AnswerReview;