import {
  useMemo,
} from "react";

import {
  motion,
} from "framer-motion";

import {
  FaArrowRight,
  FaBolt,
  FaBookOpen,
  FaCheckCircle,
  FaChartLine,
  FaCrown,
  FaHome,
  FaMedal,
  FaRedoAlt,
  FaStar,
  FaTimes,
  FaTrophy,
} from "react-icons/fa";

import {
  questions,
} from "../../data/questions";

import {
  getQuizHistory,
} from "../../utils/quizStorage";

import {
  getCategoryAttempts,
} from "../../utils/quizAnalytics";

import {
  getCategoryMastery,
} from "../../utils/achievementStorage";

/* =========================================================
   SAFE NUMBER
========================================================= */

function safeNumber(
  value,
  fallback = 0,
) {
  const number =
    Number(value);

  return Number.isFinite(number)
    ? number
    : fallback;
}

/* =========================================================
   CLAMP
========================================================= */

function clamp(
  value,
  minimum,
  maximum,
) {
  return Math.min(
    maximum,
    Math.max(
      minimum,
      value,
    ),
  );
}

/* =========================================================
   RESULT DESIGN
========================================================= */

function getResultDesign(
  percentage,
) {
  if (percentage === 100) {
    return {
      eyebrow:
        "PERFECT EXECUTION",

      title:
        "Flawless victory.",

      description:
        "You answered every question correctly.",

      label:
        "Perfect",

      text:
        "text-[#4fb728] dark:text-[#8dfb56]",

      border:
        "border-[#8dfb56]/30",

      background:
        "bg-[#8dfb56]/8",

      progress:
        "bg-[#8dfb56]",
    };
  }

  if (percentage >= 80) {
    return {
      eyebrow:
        "CHALLENGE COMPLETE",

      title:
        "Excellent work.",

      description:
        "Strong performance. You have a solid understanding of this topic.",

      label:
        "Excellent",

      text:
        "text-[#4fb728] dark:text-[#8dfb56]",

      border:
        "border-[#8dfb56]/30",

      background:
        "bg-[#8dfb56]/8",

      progress:
        "bg-[#8dfb56]",
    };
  }

  if (percentage >= 60) {
    return {
      eyebrow:
        "CHALLENGE COMPLETE",

      title:
        "Good progress.",

      description:
        "You are building a strong foundation. Review the missed questions and try again.",

      label:
        "Good",

      text:
        "text-[#c87a00] dark:text-[#ffbd59]",

      border:
        "border-[#ffbd59]/30",

      background:
        "bg-[#ffbd59]/8",

      progress:
        "bg-[#ffbd59]",
    };
  }

  return {
    eyebrow:
      "CHALLENGE COMPLETE",

    title:
      "Keep practicing.",

    description:
      "Use this attempt to identify weak areas and improve on your next run.",

    label:
      "Practice",

    text:
      "text-[#d94943] dark:text-[#ff817a]",

    border:
      "border-[#ff675f]/30",

    background:
      "bg-[#ff675f]/8",

    progress:
      "bg-[#ff675f]",
  };
}

/* =========================================================
   RESULT STAT
========================================================= */

function ResultStat({
  icon: Icon,
  value,
  label,
  helper,
}) {
  return (
    <motion.div
      whileHover={{
        y: -3,
      }}
      className="
        rounded-2xl
        border
        border-[var(--border)]
        bg-[var(--panel-muted)]
        p-4
      "
    >
      <div
        className="
          flex
          h-9
          w-9
          items-center
          justify-center
          rounded-xl
          bg-[#8dfb56]/8
          text-[#4fb728]

          dark:text-[#8dfb56]
        "
      >
        <Icon />
      </div>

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
          text-[8px]
          font-black
          uppercase
          tracking-[0.1em]
          text-[var(--text-secondary)]
        "
      >
        {label}
      </p>

      {helper && (
        <p
          className="
            mt-2
            text-[10px]
            text-[var(--text-secondary)]
          "
        >
          {helper}
        </p>
      )}
    </motion.div>
  );
}

/* =========================================================
   ACHIEVEMENT ITEM
========================================================= */

function AchievementItem({
  achievement,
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
      className="
        flex
        items-center
        gap-3
        rounded-xl
        border
        border-[#8dfb56]/20
        bg-[#8dfb56]/6
        p-3
      "
    >
      <div
        className="
          flex
          h-10
          w-10
          shrink-0
          items-center
          justify-center
          rounded-xl
          bg-[#8dfb56]/10
          text-[#4fb728]

          dark:text-[#8dfb56]
        "
      >
        <FaTrophy />
      </div>

      <div
        className="
          min-w-0
          flex-1
        "
      >
        <p
          className="
            truncate
            text-sm
            font-black
          "
        >
          {achievement.title}
        </p>

        <p
          className="
            mt-1
            text-[10px]
            text-[var(--text-secondary)]
          "
        >
          {achievement.description}
        </p>
      </div>

      <div
        className="
          shrink-0
          text-right
        "
      >
        <p
          className="
            font-terminal
            text-[9px]
            font-black
            uppercase
            text-[#4fb728]

            dark:text-[#8dfb56]
          "
        >
          Unlocked
        </p>

        <p
          className="
            mt-1
            text-[9px]
            font-bold
            text-[var(--text-secondary)]
          "
        >
          +{achievement.reward || 0} XP
        </p>
      </div>
    </motion.div>
  );
}

/* =========================================================
   QUIZ RESULT PANEL
========================================================= */

function QuizResultPanel({
  quiz,
  settings = {},

  score = 0,
  totalQuestions = 0,
  percentage: providedPercentage,

  xpEarned = 0,

  level = 1,
  currentLevelXp = 0,
  xpPerLevel = 100,

  newlyUnlocked = [],

  onRetry,
  onHome,
  onNextQuiz,
}) {
  /* =======================================================
     CATEGORY
  ======================================================= */

  const category =
    quiz?.category ||
    settings?.category ||
    "Quiz";

  /* =======================================================
     NUMBERS
  ======================================================= */

  const safeScore =
    Math.max(
      0,
      safeNumber(
        score,
        0,
      ),
    );

  const safeTotalQuestions =
    Math.max(
      0,
      safeNumber(
        totalQuestions,
        0,
      ),
    );

  const calculatedPercentage =
    safeTotalQuestions > 0
      ? Math.round(
          (safeScore /
            safeTotalQuestions) *
            100,
        )
      : 0;

  const percentage =
    clamp(
      safeNumber(
        providedPercentage,
        calculatedPercentage,
      ),
      0,
      100,
    );

  const wrongAnswers =
    Math.max(
      0,
      safeTotalQuestions -
        safeScore,
    );

  /* =======================================================
     DESIGN
  ======================================================= */

  const design =
    getResultDesign(
      percentage,
    );

  /* =======================================================
     HISTORY
  ======================================================= */

  const history =
    useMemo(
      () =>
        getQuizHistory(),
      [],
    );

  const categoryAttempts =
    useMemo(
      () =>
        getCategoryAttempts(
          history,
          category,
        ),
      [
        history,
        category,
      ],
    );

  /* =======================================================
     PERSONAL BEST
  ======================================================= */

  const bestScore =
    useMemo(() => {
      if (
        !categoryAttempts.length
      ) {
        return percentage;
      }

      return Math.max(
        percentage,

        ...categoryAttempts.map(
          (attempt) =>
            attempt.accuracy,
        ),
      );
    }, [
      categoryAttempts,
      percentage,
    ]);

  const previousAttempts =
    categoryAttempts.length;

  /* =======================================================
     MASTERY
  ======================================================= */

  const mastery =
    useMemo(
      () =>
        getCategoryMastery(
          history,
        ).find(
          (item) =>
            item.category ===
            category,
        ),
      [
        history,
        category,
      ],
    );

  const masteryProgress =
    mastery?.progress || 0;

  const masteryUnlocked =
    Boolean(
      mastery?.unlocked,
    );

  /* =======================================================
     LEVEL
  ======================================================= */

  const safeLevel =
    Math.max(
      1,
      Math.floor(
        safeNumber(
          level,
          1,
        ),
      ),
    );

  const safeXpPerLevel =
    Math.max(
      1,
      safeNumber(
        xpPerLevel,
        100,
      ),
    );

  const safeCurrentXp =
    clamp(
      safeNumber(
        currentLevelXp,
        0,
      ),
      0,
      safeXpPerLevel,
    );

  const levelProgress =
    Math.round(
      (safeCurrentXp /
        safeXpPerLevel) *
        100,
    );

  /* =======================================================
     NEXT QUIZ
  ======================================================= */

  const nextQuiz =
    useMemo(() => {
      if (
        !Array.isArray(
          questions,
        ) ||
        questions.length === 0
      ) {
        return null;
      }

      const currentIndex =
        questions.findIndex(
          (item) =>
            item.category ===
            category,
        );

      if (
        currentIndex === -1
      ) {
        return questions[0];
      }

      const nextIndex =
        (currentIndex + 1) %
        questions.length;

      return (
        questions[
          nextIndex
        ] || null
      );
    }, [
      category,
    ]);

  return (
    <main
      className="
        min-h-screen
        bg-[var(--page-bg)]
        px-4
        pb-16
        pt-28
        text-[var(--text-primary)]

        sm:px-6
      "
    >
      <div
        className="
          mx-auto
          max-w-6xl
        "
      >
        {/* =================================================
            HERO RESULT
        ================================================= */}

        <motion.section
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="
            overflow-hidden
            rounded-[28px]
            border
            border-[var(--border)]
            bg-[var(--panel-bg)]
            shadow-[var(--shadow-small)]
          "
        >
          <div
            className={`
              h-[3px]
              w-full

              ${design.progress}
            `}
          />

          <div
            className="
              p-6

              sm:p-8

              lg:p-10
            "
          >
            <div
              className="
                grid
                gap-8

                lg:grid-cols-[1fr_280px]
                lg:items-center
              "
            >
              {/* ===========================================
                  TEXT
              =========================================== */}

              <div>
                <p
                  className={`
                    font-terminal
                    text-[10px]
                    font-black
                    uppercase
                    tracking-[0.18em]

                    ${design.text}
                  `}
                >
                  &gt;{" "}
                  {design.eyebrow}
                </p>

                <h1
                  className="
                    mt-3
                    text-4xl
                    font-black
                    tracking-tight

                    sm:text-5xl
                  "
                >
                  {design.title}
                </h1>

                <p
                  className="
                    mt-4
                    max-w-2xl
                    text-sm
                    leading-7
                    text-[var(--text-secondary)]

                    sm:text-base
                  "
                >
                  {design.description}
                </p>

                <div
                  className="
                    mt-5
                    flex
                    flex-wrap
                    gap-2
                  "
                >
                  <span
                    className="
                      rounded-lg
                      border
                      border-[var(--border)]
                      bg-[var(--panel-muted)]
                      px-3
                      py-1.5
                      font-terminal
                      text-[9px]
                      font-black
                      uppercase
                      tracking-wider
                    "
                  >
                    {category}
                  </span>

                  <span
                    className="
                      rounded-lg
                      border
                      border-[var(--border)]
                      bg-[var(--panel-muted)]
                      px-3
                      py-1.5
                      font-terminal
                      text-[9px]
                      font-black
                      uppercase
                      tracking-wider
                    "
                  >
                    {settings?.difficulty ||
                      "Mixed"}
                  </span>

                  <span
                    className={`
                      rounded-lg
                      border
                      px-3
                      py-1.5
                      font-terminal
                      text-[9px]
                      font-black
                      uppercase
                      tracking-wider

                      ${design.border}
                      ${design.background}
                      ${design.text}
                    `}
                  >
                    {design.label}
                  </span>
                </div>
              </div>

              {/* ===========================================
                  SCORE CIRCLE
              =========================================== */}

              <div
                className="
                  flex
                  justify-center
                "
              >
                <div
                  className={`
                    relative
                    flex
                    h-56
                    w-56
                    items-center
                    justify-center
                    rounded-full
                    border-8

                    ${design.border}
                    ${design.background}
                  `}
                >
                  <div
                    className="
                      text-center
                    "
                  >
                    <p
                      className={`
                        text-6xl
                        font-black

                        ${design.text}
                      `}
                    >
                      {percentage}%
                    </p>

                    <p
                      className="
                        mt-2
                        font-terminal
                        text-[10px]
                        font-black
                        uppercase
                        tracking-[0.12em]
                        text-[var(--text-secondary)]
                      "
                    >
                      Final Accuracy
                    </p>

                    <p
                      className="
                        mt-2
                        text-xs
                        font-bold
                      "
                    >
                      {safeScore}
                      /
                      {safeTotalQuestions}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ===============================================
                STATS
            =============================================== */}

            <div
              className="
                mt-9
                grid
                grid-cols-2
                gap-3

                lg:grid-cols-4
              "
            >
              <ResultStat
                icon={FaCheckCircle}
                value={safeScore}
                label="Correct"
              />

              <ResultStat
                icon={FaTimes}
                value={wrongAnswers}
                label="Incorrect"
              />

              <ResultStat
                icon={FaTrophy}
                value={`${bestScore}%`}
                label="Best Score"
                helper={`${previousAttempts} saved attempts`}
              />

              <ResultStat
                icon={FaBolt}
                value={`+${safeNumber(
                  xpEarned,
                  0,
                )}`}
                label="XP Earned"
              />
            </div>
          </div>
        </motion.section>

        {/* =================================================
            PROGRESS GRID
        ================================================= */}

        <div
          className="
            mt-6
            grid
            gap-5

            lg:grid-cols-2
          "
        >
          {/* ===============================================
              LEVEL PROGRESS
          =============================================== */}

          <section
            className="
              rounded-2xl
              border
              border-[var(--border)]
              bg-[var(--panel-bg)]
              p-5
              shadow-[var(--shadow-small)]

              sm:p-6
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
              <div>
                <p
                  className="
                    font-terminal
                    text-[9px]
                    font-black
                    uppercase
                    tracking-[0.14em]
                    text-[#4fb728]

                    dark:text-[#8dfb56]
                  "
                >
                  &gt; level_progress
                </p>

                <h2
                  className="
                    mt-2
                    text-xl
                    font-black
                  "
                >
                  Level {safeLevel}
                </h2>
              </div>

              <div
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-xl
                  bg-[#8dfb56]/8
                  text-[#4fb728]

                  dark:text-[#8dfb56]
                "
              >
                <FaCrown />
              </div>
            </div>

            <div
              className="
                mt-6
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
                  tracking-wider
                  text-[var(--text-secondary)]
                "
              >
                Current XP
              </span>

              <span
                className="
                  font-terminal
                  text-[10px]
                  font-black
                "
              >
                {safeCurrentXp}
                /
                {safeXpPerLevel}
              </span>
            </div>

            <div
              className="
                mt-3
                h-2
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
                  width: `${levelProgress}%`,
                }}
                transition={{
                  duration: 0.8,
                }}
                className="
                  h-full
                  rounded-full
                  bg-[#8dfb56]
                "
              />
            </div>

            <p
              className="
                mt-3
                text-xs
                text-[var(--text-secondary)]
              "
            >
              {Math.max(
                0,
                safeXpPerLevel -
                  safeCurrentXp,
              )}{" "}
              XP remaining before
              Level {safeLevel + 1}.
            </p>
          </section>

          {/* ===============================================
              MASTERY
          =============================================== */}

          <section
            className="
              rounded-2xl
              border
              border-[var(--border)]
              bg-[var(--panel-bg)]
              p-5
              shadow-[var(--shadow-small)]

              sm:p-6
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
              <div>
                <p
                  className="
                    font-terminal
                    text-[9px]
                    font-black
                    uppercase
                    tracking-[0.14em]
                    text-[#4fb728]

                    dark:text-[#8dfb56]
                  "
                >
                  &gt; category_mastery
                </p>

                <h2
                  className="
                    mt-2
                    text-xl
                    font-black
                  "
                >
                  {category}
                </h2>
              </div>

              <div
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-xl
                  bg-[#65d8ff]/8
                  text-[#168fbd]

                  dark:text-[#65d8ff]
                "
              >
                {masteryUnlocked ? (
                  <FaMedal />
                ) : (
                  <FaChartLine />
                )}
              </div>
            </div>

            <div
              className="
                mt-6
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
                  tracking-wider
                  text-[var(--text-secondary)]
                "
              >
                Mastery progress
              </span>

              <span
                className="
                  font-terminal
                  text-[10px]
                  font-black
                  text-[#168fbd]

                  dark:text-[#65d8ff]
                "
              >
                {masteryProgress}%
              </span>
            </div>

            <div
              className="
                mt-3
                h-2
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
                  width: `${masteryProgress}%`,
                }}
                transition={{
                  duration: 0.8,
                }}
                className="
                  h-full
                  rounded-full
                  bg-[#65d8ff]
                "
              />
            </div>

            <p
              className="
                mt-3
                text-xs
                text-[var(--text-secondary)]
              "
            >
              {masteryUnlocked
                ? `${category} Master badge unlocked.`
                : `Reach 80% to unlock the ${category} Master badge.`}
            </p>
          </section>
        </div>

        {/* =================================================
            NEW ACHIEVEMENTS
        ================================================= */}

        {Array.isArray(
          newlyUnlocked,
        ) &&
          newlyUnlocked.length >
            0 && (
            <section
              className="
                mt-6
                rounded-2xl
                border
                border-[#8dfb56]/20
                bg-[#8dfb56]/[0.035]
                p-5

                sm:p-6
              "
            >
              <div
                className="
                  flex
                  items-center
                  gap-3
                "
              >
                <div
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    bg-[#8dfb56]/10
                    text-[#4fb728]

                    dark:text-[#8dfb56]
                  "
                >
                  <FaStar />
                </div>

                <div>
                  <p
                    className="
                      font-terminal
                      text-[9px]
                      font-black
                      uppercase
                      tracking-[0.14em]
                      text-[#4fb728]

                      dark:text-[#8dfb56]
                    "
                  >
                    &gt; new_unlocks
                  </p>

                  <h2
                    className="
                      mt-1
                      text-xl
                      font-black
                    "
                  >
                    New achievements
                  </h2>
                </div>
              </div>

              <div
                className="
                  mt-5
                  grid
                  gap-3

                  md:grid-cols-2
                "
              >
                {newlyUnlocked.map(
                  (
                    achievement,
                  ) => (
                    <AchievementItem
                      key={
                        achievement.id
                      }
                      achievement={
                        achievement
                      }
                    />
                  ),
                )}
              </div>
            </section>
          )}

        {/* =================================================
            NEXT CHALLENGE
        ================================================= */}

        {nextQuiz && (
          <section
            className="
              mt-6
              rounded-2xl
              border
              border-[var(--border)]
              bg-[var(--panel-bg)]
              p-5
              shadow-[var(--shadow-small)]

              sm:p-6
            "
          >
            <div
              className="
                flex
                flex-col
                gap-5

                sm:flex-row
                sm:items-center
                sm:justify-between
              "
            >
              <div>
                <p
                  className="
                    font-terminal
                    text-[9px]
                    font-black
                    uppercase
                    tracking-[0.14em]
                    text-[#4fb728]

                    dark:text-[#8dfb56]
                  "
                >
                  &gt; next_challenge
                </p>

                <h2
                  className="
                    mt-2
                    text-xl
                    font-black
                  "
                >
                  {nextQuiz.category}
                </h2>

                <p
                  className="
                    mt-2
                    max-w-xl
                    text-xs
                    leading-6
                    text-[var(--text-secondary)]
                  "
                >
                  {nextQuiz.description ||
                    "Continue your frontend learning journey with the next challenge."}
                </p>
              </div>

              {typeof onNextQuiz ===
                "function" && (
                <motion.button
                  type="button"
                  onClick={() =>
                    onNextQuiz(
                      nextQuiz,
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
                    min-h-11
                    shrink-0
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    border
                    border-[#65d8ff]/25
                    bg-[#65d8ff]/8
                    px-5
                    font-terminal
                    text-[10px]
                    font-black
                    uppercase
                    tracking-[0.08em]
                    text-[#168fbd]

                    dark:text-[#65d8ff]
                  "
                >
                  Next Challenge

                  <FaArrowRight />
                </motion.button>
              )}
            </div>
          </section>
        )}

        {/* =================================================
            ACTION BUTTONS
        ================================================= */}

        <section
          className="
            mt-6
            grid
            gap-3

            sm:grid-cols-2
          "
        >
          {typeof onRetry ===
            "function" && (
            <motion.button
              type="button"
              onClick={() =>
                onRetry(quiz)
              }
              whileHover={{
                scale: 1.01,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="
                flex
                min-h-12
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-[#8dfb56]/25
                bg-[#8dfb56]/8
                px-5
                font-terminal
                text-[10px]
                font-black
                uppercase
                tracking-[0.08em]
                text-[#4fb728]

                dark:text-[#8dfb56]
              "
            >
              <FaRedoAlt />

              Retry Challenge
            </motion.button>
          )}

          {typeof onHome ===
            "function" && (
            <motion.button
              type="button"
              onClick={onHome}
              whileHover={{
                scale: 1.01,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="
                flex
                min-h-12
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-[var(--border)]
                bg-[var(--panel-bg)]
                px-5
                font-terminal
                text-[10px]
                font-black
                uppercase
                tracking-[0.08em]
              "
            >
              <FaHome />

              Back Home
            </motion.button>
          )}
        </section>
      </div>
    </main>
  );
}

export default QuizResultPanel;