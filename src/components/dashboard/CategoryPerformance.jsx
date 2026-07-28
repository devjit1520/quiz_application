import { useMemo } from "react";

import { motion } from "framer-motion";

import {
  FaChartBar,
  FaCheckCircle,
  FaCode,
  FaHtml5,
  FaJs,
  FaLightbulb,
  FaReact,
  FaStar,
  FaTerminal,
  FaTrophy,
} from "react-icons/fa";

import {
  getAverageQuizScore,
  getCategoryAnalytics,
  getOverallAccuracy,
  getStrongestCategory,
  getWeakestCategory,
} from "../../utils/analyticsUtils";

const categoryDesigns = {
  JavaScript: {
    icon: FaJs,
    accent: "#ffbd59",
    textClass:
      "text-[#d88b00] dark:text-[#ffbd59]",
    backgroundClass:
      "border-[#ffbd59]/25 bg-[#ffbd59]/8",
  },

  React: {
    icon: FaReact,
    accent: "#65d8ff",
    textClass:
      "text-[#168fbd] dark:text-[#65d8ff]",
    backgroundClass:
      "border-[#65d8ff]/25 bg-[#65d8ff]/8",
  },

  HTML: {
    icon: FaHtml5,
    accent: "#ff8f5a",
    textClass:
      "text-[#d55a22] dark:text-[#ff8f5a]",
    backgroundClass:
      "border-[#ff8f5a]/25 bg-[#ff8f5a]/8",
  },
};

function CategoryPerformance({
  history = [],
  quizzes = [],
}) {
  const analytics = useMemo(
    () =>
      getCategoryAnalytics(
        history,
        quizzes,
      ),
    [history, quizzes],
  );

  const strongestCategory =
    useMemo(
      () =>
        getStrongestCategory(
          analytics,
        ),
      [analytics],
    );

  const weakestCategory =
    useMemo(
      () =>
        getWeakestCategory(
          analytics,
        ),
      [analytics],
    );

  const overallAccuracy =
    useMemo(
      () =>
        getOverallAccuracy(
          history,
        ),
      [history],
    );

  const averageQuizScore =
    useMemo(
      () =>
        getAverageQuizScore(
          history,
        ),
      [history],
    );

  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 22,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.12,
      }}
      transition={{
        duration: 0.5,
      }}
      className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--panel-bg)] shadow-[var(--shadow-small)] backdrop-blur-xl"
    >
      <div className="border-b border-[var(--border)] px-5 py-4">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#8dfb56]/25 bg-[#8dfb56]/8 text-[#4fb728] dark:text-[#8dfb56]">
              <FaTerminal />
            </div>

            <div>
              <p className="font-terminal text-[10px] font-black uppercase tracking-[0.15em] text-[var(--text-muted)]">
                analytics.categories
              </p>

              <h3 className="mt-1 text-2xl font-black">
                Category performance matrix
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <SummaryMetric
              icon={FaCheckCircle}
              label="Overall"
              value={`${overallAccuracy}%`}
              accent="#8dfb56"
            />

            <SummaryMetric
              icon={FaChartBar}
              label="Average"
              value={`${averageQuizScore}%`}
              accent="#c8a5ff"
            />
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-7">
        {history.length === 0 ? (
          <EmptyAnalytics />
        ) : (
          <>
            <div className="grid gap-5 lg:grid-cols-3">
              {analytics.map(
                (
                  category,
                  index,
                ) => (
                  <CategoryCard
                    key={
                      category.category
                    }
                    category={
                      category
                    }
                    index={index}
                  />
                ),
              )}
            </div>

            <LearningInsight
              strongestCategory={
                strongestCategory
              }
              weakestCategory={
                weakestCategory
              }
            />
          </>
        )}
      </div>
    </motion.section>
  );
}

function CategoryCard({
  category,
  index,
}) {
  const design =
    categoryDesigns[
      category.category
    ] || {
      icon: FaCode,
      accent: "#c8a5ff",
      textClass:
        "text-[#8a5bc0] dark:text-[#c8a5ff]",
      backgroundClass:
        "border-[#c8a5ff]/25 bg-[#c8a5ff]/8",
    };

  const Icon = design.icon;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 18,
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
          index * 0.07,
      }}
      whileHover={{
        y: -5,
      }}
      className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--panel-muted)] p-5"
    >
      <div
        className="absolute inset-x-0 top-0 h-[2px]"
        style={{
          backgroundColor:
            design.accent,
        }}
      />

      <div className="flex items-start justify-between gap-4">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-lg border text-xl ${design.backgroundClass} ${design.textClass}`}
        >
          <Icon />
        </div>

        <span className="rounded-lg border border-[var(--border)] bg-[var(--panel-bg)] px-3 py-1.5 font-terminal text-[9px] font-black uppercase tracking-[0.08em] text-[var(--text-muted)]">
          {category.totalAttempts} attempts
        </span>
      </div>

      <p className="mt-5 font-terminal text-[9px] font-black uppercase tracking-[0.12em] text-[var(--text-muted)]">
        &gt; module_
        {category.category.toLowerCase()}
      </p>

      <h4 className="mt-2 text-xl font-black">
        {category.category}
      </h4>

      <div className="mt-5">
        <div className="flex items-center justify-between font-terminal text-[10px] font-black uppercase tracking-[0.09em]">
          <span className="text-[var(--text-muted)]">
            Average accuracy
          </span>

          <span
            style={{
              color:
                design.accent,
            }}
          >
            {category.averagePercentage}%
          </span>
        </div>

        <div className="mt-3 h-2.5 overflow-hidden rounded-sm bg-[var(--page-bg)]">
          <motion.div
            initial={{
              width: 0,
            }}
            whileInView={{
              width: `${category.averagePercentage}%`,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              delay:
                0.15 +
                index * 0.06,
              duration: 0.8,
            }}
            className="h-full"
            style={{
              backgroundColor:
                design.accent,
            }}
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <CategoryValue
          icon={FaTrophy}
          label="Best"
          value={`${category.bestPercentage}%`}
          accent="#ffbd59"
        />

        <CategoryValue
          icon={FaStar}
          label="Latest"
          value={`${category.latestPercentage}%`}
          accent="#c8a5ff"
        />
      </div>
    </motion.article>
  );
}

function CategoryValue({
  icon: Icon,
  label,
  value,
  accent,
}) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--panel-bg)] p-3">
      <Icon
        style={{
          color: accent,
        }}
      />

      <p className="mt-2 font-terminal text-lg font-black">
        {value}
      </p>

      <p className="mt-1 font-terminal text-[8px] font-black uppercase tracking-[0.1em] text-[var(--text-muted)]">
        {label}
      </p>
    </div>
  );
}

function SummaryMetric({
  icon: Icon,
  label,
  value,
  accent,
}) {
  return (
    <div className="min-w-32 rounded-xl border border-[var(--border)] bg-[var(--panel-muted)] p-4 text-center">
      <Icon
        className="mx-auto"
        style={{
          color: accent,
        }}
      />

      <p className="mt-2 font-terminal text-xl font-black">
        {value}
      </p>

      <p className="mt-1 font-terminal text-[8px] font-black uppercase tracking-[0.1em] text-[var(--text-muted)]">
        {label}
      </p>
    </div>
  );
}

function LearningInsight({
  strongestCategory,
  weakestCategory,
}) {
  if (!strongestCategory) {
    return null;
  }

  return (
    <div className="mt-7 rounded-xl border border-[#8dfb56]/20 bg-[#8dfb56]/6 p-5">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#8dfb56]/25 bg-[#8dfb56]/10 text-[#8dfb56]">
          <FaLightbulb />
        </div>

        <div>
          <p className="font-terminal text-[10px] font-black uppercase tracking-[0.15em] text-[#4fb728] dark:text-[#8dfb56]">
            &gt; learning_insight
          </p>

          <h4 className="mt-2 text-lg font-black">
            Strongest module:{" "}
            {strongestCategory.category}
          </h4>

          <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">
            Your current average in{" "}
            <span className="font-black text-[var(--text-primary)]">
              {strongestCategory.category}
            </span>{" "}
            is{" "}
            <span className="font-terminal font-black text-[#4fb728] dark:text-[#8dfb56]">
              {strongestCategory.averagePercentage}%
            </span>
            .

            {weakestCategory &&
              weakestCategory.category !==
                strongestCategory.category && (
                <>
                  {" "}
                  Your next recommended focus is{" "}
                  <span className="font-black text-[var(--text-primary)]">
                    {weakestCategory.category}
                  </span>
                  .
                </>
              )}
          </p>
        </div>
      </div>
    </div>
  );
}

function EmptyAnalytics() {
  return (
    <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--panel-muted)] px-6 py-14 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--panel-bg)] text-xl text-[var(--text-muted)]">
        <FaChartBar />
      </div>

      <p className="mt-4 font-terminal text-xs font-black uppercase tracking-[0.14em] text-[var(--text-muted)]">
        analytics_not_found
      </p>

      <h4 className="mt-3 text-xl font-black">
        No performance data yet
      </h4>

      <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-[var(--text-secondary)]">
        Complete your first quiz to generate
        category analytics and personalized
        learning insights.
      </p>
    </div>
  );
}

export default CategoryPerformance;