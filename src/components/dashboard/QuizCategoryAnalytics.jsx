import {
  useMemo,
} from "react";

import {
  motion,
} from "framer-motion";

import {
  FiActivity,
  FiAward,
  FiBookOpen,
  FiCheckCircle,
  FiTarget,
  FiZap,
} from "react-icons/fi";

import {
  getQuizPlayerSummary,
} from "../../utils/quizAnalytics";

/* =========================================================
   STAT CARD
========================================================= */

function StatCard({
  icon: Icon,
  value,
  label,
}) {
  return (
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
      <Icon
        size={17}
        className="
          text-emerald-500
        "
      />

      <p
        className="
          mt-3
          text-2xl
          font-black
          text-slate-950

          dark:text-white
        "
      >
        {value}
      </p>

      <p
        className="
          mt-1
          text-[10px]
          font-bold
          uppercase
          tracking-[0.12em]
          text-slate-400
        "
      >
        {label}
      </p>
    </div>
  );
}

/* =========================================================
   CATEGORY ROW
========================================================= */

function CategoryRow({
  item,
  index,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: -10,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        delay:
          index * 0.035,
      }}
      className="
        rounded-2xl
        border
        border-slate-200
        bg-slate-50
        p-4

        dark:border-white/[0.06]
        dark:bg-white/[0.025]
      "
    >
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
            min-w-0
          "
        >
          <div
            className="
              flex
              items-center
              gap-2
            "
          >
            <span
              className={`
                h-2
                w-2
                rounded-full

                ${
                  item.completed
                    ? "bg-emerald-400"
                    : "bg-slate-300 dark:bg-slate-700"
                }
              `}
            />

            <h3
              className="
                truncate
                text-sm
                font-black
                text-slate-900

                dark:text-white
              "
            >
              {item.category}
            </h3>
          </div>

          <p
            className="
              mt-1
              text-[10px]
              font-bold
              uppercase
              tracking-wider
              text-slate-400
            "
          >
            {item.attempts}{" "}
            {item.attempts === 1
              ? "attempt"
              : "attempts"}
          </p>
        </div>

        <div
          className="
            text-right
          "
        >
          <p
            className="
              text-lg
              font-black
              text-emerald-600

              dark:text-emerald-300
            "
          >
            {item.bestAccuracy}%
          </p>

          <p
            className="
              text-[9px]
              font-bold
              uppercase
              text-slate-400
            "
          >
            Best
          </p>
        </div>
      </div>

      <div
        className="
          mt-4
          h-1.5
          overflow-hidden
          rounded-full
          bg-slate-200

          dark:bg-white/[0.06]
        "
      >
        <motion.div
          initial={{
            width: 0,
          }}
          animate={{
            width: `${item.bestAccuracy}%`,
          }}
          transition={{
            duration: 0.65,
          }}
          className="
            h-full
            rounded-full
            bg-emerald-400
          "
        />
      </div>

      <div
        className="
          mt-3
          flex
          items-center
          justify-between
          gap-3
          text-[10px]
          font-bold
          text-slate-400
        "
      >
        <span>
          Avg{" "}
          {item.averageAccuracy}%
        </span>

        <span>
          {item.totalCorrect}/
          {item.totalAnswered} correct
        </span>
      </div>
    </motion.div>
  );
}

/* =========================================================
   QUIZ CATEGORY ANALYTICS
========================================================= */

function QuizCategoryAnalytics({
  history = [],
}) {
  const summary =
    useMemo(
      () =>
        getQuizPlayerSummary(
          history
        ),
      [history]
    );

  return (
    <section
      className="
        rounded-[28px]
        border
        border-slate-200
        bg-white
        p-5
        shadow-sm

        dark:border-white/[0.08]
        dark:bg-[#080c09]
        dark:shadow-none

        sm:p-6
      "
    >
      {/* Header */}

      <div
        className="
          flex
          flex-col
          gap-4

          sm:flex-row
          sm:items-center
          sm:justify-between
        "
      >
        <div>
          <p
            className="
              font-mono
              text-[10px]
              font-bold
              uppercase
              tracking-[0.16em]
              text-emerald-600

              dark:text-emerald-300
            "
          >
            &gt; category_analytics
          </p>

          <h2
            className="
              mt-2
              text-xl
              font-black
              text-slate-950

              dark:text-white
            "
          >
            Quiz Performance
          </h2>

          <p
            className="
              mt-1
              text-sm
              text-slate-500

              dark:text-slate-400
            "
          >
            Your performance across
            every frontend challenge.
          </p>
        </div>

        <div
          className="
            rounded-xl
            border
            border-emerald-500/20
            bg-emerald-500/[0.06]
            px-4
            py-3
          "
        >
          <p
            className="
              text-[9px]
              font-black
              uppercase
              tracking-wider
              text-slate-400
            "
          >
            Library Progress
          </p>

          <p
            className="
              mt-1
              text-xl
              font-black
              text-emerald-600

              dark:text-emerald-300
            "
          >
            {
              summary.libraryCompletion
            }
            %
          </p>
        </div>
      </div>

      {/* Stats */}

      <div
        className="
          mt-6
          grid
          gap-3

          grid-cols-2

          xl:grid-cols-4
        "
      >
        <StatCard
          icon={FiBookOpen}
          value={
            summary.quizzesCompleted
          }
          label="Completed"
        />

        <StatCard
          icon={FiTarget}
          value={`${summary.bestAccuracy}%`}
          label="Best Accuracy"
        />

        <StatCard
          icon={FiActivity}
          value={`${summary.averageAccuracy}%`}
          label="Average"
        />

        <StatCard
          icon={FiZap}
          value={
            summary.historyXp
          }
          label="Quiz XP"
        />
      </div>

      {/* Insights */}

      <div
        className="
          mt-5
          grid
          gap-3

          md:grid-cols-3
        "
      >
        <div
          className="
            rounded-2xl
            border
            border-emerald-500/15
            bg-emerald-500/[0.05]
            p-4
          "
        >
          <FiAward
            className="
              text-emerald-500
            "
          />

          <p
            className="
              mt-3
              text-[10px]
              font-bold
              uppercase
              text-slate-400
            "
          >
            Strongest
          </p>

          <p
            className="
              mt-1
              truncate
              font-black
              text-slate-900

              dark:text-white
            "
          >
            {summary
              .strongestCategory
              ?.category ||
              "Not available"}
          </p>

          <p
            className="
              mt-1
              text-xs
              text-slate-500

              dark:text-slate-400
            "
          >
            {summary
              .strongestCategory
              ? `${summary.strongestCategory.bestAccuracy}% best score`
              : "Complete a quiz first."}
          </p>
        </div>

        <div
          className="
            rounded-2xl
            border
            border-amber-500/15
            bg-amber-500/[0.05]
            p-4
          "
        >
          <FiTarget
            className="
              text-amber-500
            "
          />

          <p
            className="
              mt-3
              text-[10px]
              font-bold
              uppercase
              text-slate-400
            "
          >
            Practice Next
          </p>

          <p
            className="
              mt-1
              truncate
              font-black
              text-slate-900

              dark:text-white
            "
          >
            {summary
              .weakestCategory
              ?.category ||
              "Not available"}
          </p>

          <p
            className="
              mt-1
              text-xs
              text-slate-500

              dark:text-slate-400
            "
          >
            {summary
              .weakestCategory
              ? `${summary.weakestCategory.averageAccuracy}% average`
              : "Complete more quizzes."}
          </p>
        </div>

        <div
          className="
            rounded-2xl
            border
            border-violet-500/15
            bg-violet-500/[0.05]
            p-4
          "
        >
          <FiCheckCircle
            className="
              text-violet-500
            "
          />

          <p
            className="
              mt-3
              text-[10px]
              font-bold
              uppercase
              text-slate-400
            "
          >
            Categories Done
          </p>

          <p
            className="
              mt-1
              font-black
              text-slate-900

              dark:text-white
            "
          >
            {
              summary.completedCategories
            }
            /
            {
              summary.totalCategories
            }
          </p>

          <p
            className="
              mt-1
              text-xs
              text-slate-500

              dark:text-slate-400
            "
          >
            Keep exploring the
            challenge library.
          </p>
        </div>
      </div>

      {/* Categories */}

      <div
        className="
          mt-6
          grid
          gap-3

          md:grid-cols-2
        "
      >
        {summary.categoryAnalytics.map(
          (
            item,
            index
          ) => (
            <CategoryRow
              key={
                item.category
              }
              item={item}
              index={index}
            />
          )
        )}
      </div>
    </section>
  );
}

export default QuizCategoryAnalytics;