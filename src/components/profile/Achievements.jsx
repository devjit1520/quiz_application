import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  motion,
} from "framer-motion";

import {
  FaAward,
  FaBookOpen,
  FaCheckCircle,
  FaCode,
  FaCrown,
  FaCss3Alt,
  FaFire,
  FaGitAlt,
  FaHtml5,
  FaJs,
  FaLock,
  FaMedal,
  FaReact,
  FaStar,
  FaTrophy,
} from "react-icons/fa";

import {
  getQuizHistory,
} from "../../utils/quizStorage";

import {
  getAchievementRegistry,
  getAchievementSummary,
} from "../../utils/achievementStorage";

/* =========================================================
   FILTERS
========================================================= */

const achievementFilters = [
  "All",
  "Unlocked",
  "Locked",
  "Milestone",
  "Performance",
  "Mastery",
];

/* =========================================================
   ICON MAP
========================================================= */

function getAchievementIcon(
  icon,
) {
  const iconMap = {
    trophy: FaTrophy,
    book: FaBookOpen,
    medal: FaMedal,
    fire: FaFire,
    star: FaStar,
    award: FaAward,
    crown: FaCrown,
    check: FaCheckCircle,
    code: FaCode,

    JavaScript: FaJs,
    "JavaScript ES6+": FaJs,

    HTML: FaHtml5,
    CSS: FaCss3Alt,

    React: FaReact,
    "React Hooks": FaReact,

    "Git & GitHub": FaGitAlt,
  };

  return (
    iconMap[icon] ||
    FaCode
  );
}

/* =========================================================
   RARITY STYLE
========================================================= */

function getRarityStyle(
  rarity,
) {
  switch (rarity) {
    case "Legendary":
      return {
        text:
          "text-fuchsia-600 dark:text-fuchsia-300",

        border:
          "border-fuchsia-500/25",

        background:
          "bg-fuchsia-500/8",
      };

    case "Epic":
      return {
        text:
          "text-violet-600 dark:text-violet-300",

        border:
          "border-violet-500/25",

        background:
          "bg-violet-500/8",
      };

    case "Rare":
      return {
        text:
          "text-sky-600 dark:text-sky-300",

        border:
          "border-sky-500/25",

        background:
          "bg-sky-500/8",
      };

    default:
      return {
        text:
          "text-[#4fb728] dark:text-[#8dfb56]",

        border:
          "border-[#8dfb56]/25",

        background:
          "bg-[#8dfb56]/7",
      };
  }
}

/* =========================================================
   SUMMARY CARD
========================================================= */

function SummaryCard({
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
        text-center
      "
    >
      <p
        className="
          text-2xl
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
   ACHIEVEMENT CARD
========================================================= */

function AchievementCard({
  achievement,
  index,
}) {
  const Icon =
    getAchievementIcon(
      achievement.icon,
    );

  const rarity =
    getRarityStyle(
      achievement.rarity,
    );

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
        amount: 0.15,
      }}
      transition={{
        duration: 0.35,

        delay:
          Math.min(
            index * 0.035,
            0.25,
          ),
      }}
      whileHover={{
        y: -4,
      }}
      className={`
        relative
        overflow-hidden
        rounded-2xl
        border
        p-5
        transition

        ${
          achievement.unlocked
            ? `
              border-[#8dfb56]/20
              bg-[#8dfb56]/[0.035]
            `
            : `
              border-[var(--border)]
              bg-[var(--panel-bg)]
            `
        }
      `}
    >
      {/* =================================================
          UNLOCKED ACCENT
      ================================================= */}

      {achievement.unlocked && (
        <div
          className="
            absolute
            inset-x-0
            top-0
            h-[2px]
            bg-[#8dfb56]
          "
        />
      )}

      <div
        className="
          flex
          items-start
          justify-between
          gap-4
        "
      >
        {/* Icon */}

        <div
          className={`
            flex
            h-14
            w-14
            shrink-0
            items-center
            justify-center
            rounded-xl
            border
            text-xl

            ${
              achievement.unlocked
                ? `
                  border-[#8dfb56]/25
                  bg-[#8dfb56]/10
                  text-[#4fb728]

                  dark:text-[#8dfb56]
                `
                : `
                  border-[var(--border)]
                  bg-[var(--panel-muted)]
                  text-[var(--text-secondary)]
                `
            }
          `}
        >
          {achievement.unlocked ? (
            <Icon />
          ) : (
            <FaLock />
          )}
        </div>

        {/* Status */}

        <div
          className="
            flex
            flex-col
            items-end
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
              text-[8px]
              font-black
              uppercase
              tracking-[0.1em]

              ${
                achievement.unlocked
                  ? `
                    border-[#8dfb56]/25
                    bg-[#8dfb56]/8
                    text-[#4fb728]

                    dark:text-[#8dfb56]
                  `
                  : `
                    border-[var(--border)]
                    bg-[var(--panel-muted)]
                    text-[var(--text-secondary)]
                  `
              }
            `}
          >
            {achievement.unlocked
              ? "Unlocked"
              : "Locked"}
          </span>

          <span
            className={`
              rounded-lg
              border
              px-2
              py-1
              font-terminal
              text-[8px]
              font-black
              uppercase
              tracking-[0.08em]

              ${rarity.border}
              ${rarity.background}
              ${rarity.text}
            `}
          >
            {achievement.rarity}
          </span>
        </div>
      </div>

      {/* =================================================
          CONTENT
      ================================================= */}

      <p
        className="
          mt-5
          font-terminal
          text-[9px]
          font-black
          uppercase
          tracking-[0.13em]
          text-[#4fb728]

          dark:text-[#8dfb56]
        "
      >
        {achievement.group}
      </p>

      <h3
        className="
          mt-2
          text-lg
          font-black
          text-[var(--text-primary)]
        "
      >
        {achievement.title}
      </h3>

      <p
        className="
          mt-2
          min-h-12
          text-sm
          leading-6
          text-[var(--text-secondary)]
        "
      >
        {achievement.description}
      </p>

      {/* =================================================
          PROGRESS
      ================================================= */}

      <div
        className="
          mt-5
        "
      >
        <div
          className="
            flex
            items-center
            justify-between
            gap-3
          "
        >
          <p
            className="
              font-terminal
              text-[8px]
              font-black
              uppercase
              tracking-wider
              text-[var(--text-secondary)]
            "
          >
            Progress
          </p>

          <p
            className="
              font-terminal
              text-[9px]
              font-black
              text-[var(--text-primary)]
            "
          >
            {
              achievement
                .progress
                .current
            }
            /
            {
              achievement
                .progress
                .target
            }
          </p>
        </div>

        <div
          className="
            mt-2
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
            whileInView={{
              width: `${
                achievement
                  .progress
                  .percentage
              }%`,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.65,
            }}
            className={`
              h-full
              rounded-full

              ${
                achievement.unlocked
                  ? "bg-[#8dfb56]"
                  : "bg-[var(--text-secondary)]"
              }
            `}
          />
        </div>
      </div>

      {/* =================================================
          REWARD
      ================================================= */}

      <div
        className="
          mt-5
          flex
          items-center
          justify-between
          gap-3
          border-t
          border-[var(--border)]
          pt-4
        "
      >
        <span
          className="
            font-terminal
            text-[8px]
            font-black
            uppercase
            tracking-[0.1em]
            text-[var(--text-secondary)]
          "
        >
          Badge reward
        </span>

        <span
          className="
            flex
            items-center
            gap-1
            font-terminal
            text-[10px]
            font-black
            text-[#4fb728]

            dark:text-[#8dfb56]
          "
        >
          <FaStar />

          {achievement.reward}
          {" "}
          XP
        </span>
      </div>
    </motion.article>
  );
}

/* =========================================================
   ACHIEVEMENTS
========================================================= */

function Achievements({
  refreshKey = 0,
}) {
  const [
    filter,
    setFilter,
  ] = useState("All");

  const [
    registry,
    setRegistry,
  ] = useState([]);

  const [
    summary,
    setSummary,
  ] = useState({
    total: 0,
    unlocked: 0,
    locked: 0,
    progress: 0,
    totalRewards: 0,
  });

  /* =======================================================
     LOAD ACHIEVEMENTS
  ======================================================= */

  useEffect(() => {
    const history =
      getQuizHistory();

    setRegistry(
      getAchievementRegistry(
        history,
      ),
    );

    setSummary(
      getAchievementSummary(
        history,
      ),
    );
  }, [refreshKey]);

  /* =======================================================
     FILTERED ACHIEVEMENTS
  ======================================================= */

  const filteredAchievements =
    useMemo(() => {
      if (
        filter === "All"
      ) {
        return registry;
      }

      if (
        filter ===
        "Unlocked"
      ) {
        return registry.filter(
          (achievement) =>
            achievement.unlocked,
        );
      }

      if (
        filter === "Locked"
      ) {
        return registry.filter(
          (achievement) =>
            !achievement.unlocked,
        );
      }

      return registry.filter(
        (achievement) =>
          achievement.group ===
          filter,
      );
    }, [
      registry,
      filter,
    ]);

  return (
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
            &gt; achievements.registry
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
            Achievement registry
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
            Complete challenges,
            master frontend topics,
            improve your accuracy
            and unlock permanent
            QuizMaster badges.
          </p>
        </div>

        <div
          className="
            rounded-xl
            border
            border-[#8dfb56]/20
            bg-[#8dfb56]/5
            px-5
            py-4
          "
        >
          <p
            className="
              font-terminal
              text-[9px]
              font-black
              uppercase
              tracking-wider
              text-[var(--text-secondary)]
            "
          >
            Registry completion
          </p>

          <p
            className="
              mt-1
              text-2xl
              font-black
              text-[#4fb728]

              dark:text-[#8dfb56]
            "
          >
            {summary.progress}%
          </p>
        </div>
      </div>

      {/* =================================================
          SUMMARY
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
        <SummaryCard
          value={
            summary.unlocked
          }
          label="Unlocked"
        />

        <SummaryCard
          value={
            summary.locked
          }
          label="Remaining"
        />

        <SummaryCard
          value={
            summary.total
          }
          label="Total Badges"
        />

        <SummaryCard
          value={
            summary.totalRewards
          }
          label="Badge XP"
        />
      </div>

      {/* =================================================
          OVERALL PROGRESS
      ================================================= */}

      <div
        className="
          mt-5
          rounded-xl
          border
          border-[var(--border)]
          bg-[var(--panel-bg)]
          p-4
        "
      >
        <div
          className="
            flex
            items-center
            justify-between
            gap-3
          "
        >
          <p
            className="
              font-terminal
              text-[9px]
              font-black
              uppercase
              tracking-[0.1em]
              text-[var(--text-secondary)]
            "
          >
            Achievement progress
          </p>

          <p
            className="
              font-terminal
              text-[10px]
              font-black
              text-[#4fb728]

              dark:text-[#8dfb56]
            "
          >
            {summary.unlocked}
            /
            {summary.total}
          </p>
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
              width: `${summary.progress}%`,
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
      </div>

      {/* =================================================
          FILTERS
      ================================================= */}

      <div
        className="
          mt-6
          flex
          gap-2
          overflow-x-auto
          pb-2
        "
      >
        {achievementFilters.map(
          (item) => (
            <button
              key={item}
              type="button"
              onClick={() =>
                setFilter(item)
              }
              className={`
                min-h-10
                shrink-0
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
                  filter === item
                    ? `
                      border-[#8dfb56]
                      bg-[#8dfb56]
                      text-black
                    `
                    : `
                      border-[var(--border)]
                      bg-[var(--panel-bg)]
                      text-[var(--text-secondary)]
                    `
                }
              `}
            >
              {item}
            </button>
          ),
        )}
      </div>

      {/* =================================================
          BADGES
      ================================================= */}

      <div
        className="
          mt-5
          grid
          gap-4

          md:grid-cols-2

          xl:grid-cols-3
        "
      >
        {filteredAchievements.map(
          (
            achievement,
            index,
          ) => (
            <AchievementCard
              key={
                achievement.id
              }
              achievement={
                achievement
              }
              index={index}
            />
          ),
        )}
      </div>
    </section>
  );
}

export default Achievements;