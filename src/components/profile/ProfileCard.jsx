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
  FaBullseye,
  FaChartLine,
  FaCheckCircle,
  FaCode,
  FaCrown,
  FaEdit,
  FaFire,
  FaLayerGroup,
  FaMedal,
  FaStar,
  FaTrophy,
} from "react-icons/fa";

import {
  getQuizHistory,
} from "../../utils/quizStorage";

import {
  getQuizPlayerSummary,
} from "../../utils/quizAnalytics";

import {
  getAchievementSummary,
  getCategoryMastery,
} from "../../utils/achievementStorage";

/* =========================================================
   SAFE NUMBER
========================================================= */

function safeNumber(
  value,
  fallback = 0,
) {
  const parsed =
    Number(value);

  return Number.isFinite(parsed)
    ? parsed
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
   GET PLAYER NAME
========================================================= */

function getPlayerName(
  profile,
) {
  const directName =
    String(
      profile?.name ||
        profile?.displayName ||
        "",
    ).trim();

  if (directName) {
    return directName;
  }

  const firstName =
    String(
      profile?.firstName ||
        "",
    ).trim();

  const lastName =
    String(
      profile?.lastName ||
        "",
    ).trim();

  const combinedName =
    [
      firstName,
      lastName,
    ]
      .filter(Boolean)
      .join(" ")
      .trim();

  return (
    combinedName ||
    "Quiz Player"
  );
}

/* =========================================================
   GET INITIAL
========================================================= */

function getPlayerInitial(
  name,
) {
  const value =
    String(name || "")
      .trim();

  if (!value) {
    return "Q";
  }

  return value
    .charAt(0)
    .toUpperCase();
}

/* =========================================================
   GET LIFETIME XP
========================================================= */

function getLifetimeXp(
  profile,
) {
  return Math.max(
    0,
    safeNumber(
      profile?.lifetimeXp ??
        profile?.totalXp ??
        profile?.xp,
      0,
    ),
  );
}

/* =========================================================
   GET LEVEL
========================================================= */

function getPlayerLevel(
  profile,
  lifetimeXp,
) {
  const storedLevel =
    safeNumber(
      profile?.level,
      0,
    );

  if (storedLevel > 0) {
    return Math.max(
      1,
      Math.floor(
        storedLevel,
      ),
    );
  }

  return (
    Math.floor(
      lifetimeXp / 100,
    ) + 1
  );
}

/* =========================================================
   GET CURRENT LEVEL XP
========================================================= */

function getCurrentLevelXp(
  profile,
  lifetimeXp,
  level,
) {
  const stored =
    profile?.currentLevelXp ??
    profile?.levelXp;

  if (
    stored !== undefined &&
    stored !== null
  ) {
    return clamp(
      safeNumber(
        stored,
        0,
      ),
      0,
      100,
    );
  }

  const calculated =
    lifetimeXp -
    (level - 1) * 100;

  return clamp(
    calculated,
    0,
    100,
  );
}

/* =========================================================
   GET STREAK
========================================================= */

function getPlayerStreak(
  profile,
) {
  return Math.max(
    0,
    safeNumber(
      profile?.currentStreak ??
        profile?.streak ??
        profile?.learningStreak,
      0,
    ),
  );
}

/* =========================================================
   GET RANK
========================================================= */

function getPlayerRank(
  level,
) {
  if (level >= 16) {
    return {
      name:
        "Frontend Master",

      icon:
        FaCrown,
    };
  }

  if (level >= 11) {
    return {
      name: "Expert",
      icon: FaCrown,
    };
  }

  if (level >= 8) {
    return {
      name: "Specialist",
      icon: FaMedal,
    };
  }

  if (level >= 5) {
    return {
      name: "Explorer",
      icon: FaAward,
    };
  }

  if (level >= 3) {
    return {
      name: "Learner",
      icon: FaBookOpen,
    };
  }

  return {
    name: "Beginner",
    icon: FaStar,
  };
}

/* =========================================================
   FORMAT ACHIEVEMENT DATE
========================================================= */

function formatAchievementDate(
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

  return date.toLocaleDateString(
    undefined,
    {
      day: "numeric",
      month: "short",
    },
  );
}

/* =========================================================
   PROFILE STAT
========================================================= */

function ProfileStat({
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
          h-10
          w-10
          items-center
          justify-center
          rounded-xl
          border
          border-[#8dfb56]/20
          bg-[#8dfb56]/7
          text-[#4fb728]

          dark:text-[#8dfb56]
        "
      >
        <Icon />
      </div>

      <p
        className="
          mt-4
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

      {helper && (
        <p
          className="
            mt-2
            text-[11px]
            leading-5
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
   SMALL INFO CARD
========================================================= */

function InfoCard({
  eyebrow,
  value,
  description,
  icon: Icon,
}) {
  return (
    <div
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
          <p
            className="
              font-terminal
              text-[9px]
              font-black
              uppercase
              tracking-[0.12em]
              text-[var(--text-secondary)]
            "
          >
            {eyebrow}
          </p>

          <p
            className="
              mt-2
              truncate
              text-lg
              font-black
              text-[var(--text-primary)]
            "
          >
            {value}
          </p>
        </div>

        <div
          className="
            flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center
            rounded-lg
            bg-[#8dfb56]/8
            text-[#4fb728]

            dark:text-[#8dfb56]
          "
        >
          <Icon />
        </div>
      </div>

      <p
        className="
          mt-2
          text-xs
          leading-5
          text-[var(--text-secondary)]
        "
      >
        {description}
      </p>
    </div>
  );
}

/* =========================================================
   MASTERY ITEM
========================================================= */

function MasteryItem({
  item,
  index,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: -8,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        delay:
          index * 0.03,
      }}
      className="
        rounded-xl
        border
        border-[var(--border)]
        bg-[var(--panel-muted)]
        p-3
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
                shrink-0
                rounded-full

                ${
                  item.unlocked
                    ? "bg-[#8dfb56]"
                    : "bg-[var(--text-secondary)] opacity-30"
                }
              `}
            />

            <p
              className="
                truncate
                text-xs
                font-black
                text-[var(--text-primary)]
              "
            >
              {item.category}
            </p>
          </div>
        </div>

        <p
          className={`
            shrink-0
            font-terminal
            text-[10px]
            font-black

            ${
              item.unlocked
                ? "text-[#4fb728] dark:text-[#8dfb56]"
                : "text-[var(--text-secondary)]"
            }
          `}
        >
          {item.progress}%
        </p>
      </div>

      <div
        className="
          mt-3
          h-1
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
            width: `${item.progress}%`,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.55,
          }}
          className={`
            h-full
            rounded-full

            ${
              item.unlocked
                ? "bg-[#8dfb56]"
                : "bg-[var(--text-secondary)] opacity-40"
            }
          `}
        />
      </div>
    </motion.div>
  );
}

/* =========================================================
   RECENT ACHIEVEMENT
========================================================= */

function RecentAchievement({
  achievement,
}) {
  return (
    <div
      className="
        flex
        items-center
        gap-3
        rounded-xl
        border
        border-[var(--border)]
        bg-[var(--panel-muted)]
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
          border
          border-[#8dfb56]/20
          bg-[#8dfb56]/8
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
            text-[var(--text-primary)]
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
          {achievement.rarity}
          {achievement.unlockedAt
            ? ` · ${formatAchievementDate(
                achievement.unlockedAt,
              )}`
            : ""}
        </p>
      </div>

      <FaCheckCircle
        className="
          shrink-0
          text-[#4fb728]

          dark:text-[#8dfb56]
        "
      />
    </div>
  );
}

/* =========================================================
   PROFILE CARD
========================================================= */

function ProfileCard({
  profile = {},
  onEdit,
  refreshKey = 0,
}) {
  /* =======================================================
     HISTORY
  ======================================================= */

  const [
    history,
    setHistory,
  ] = useState(() =>
    getQuizHistory(),
  );

  /* =======================================================
     REFRESH HISTORY
  ======================================================= */

  useEffect(() => {
    setHistory(
      getQuizHistory(),
    );
  }, [
    refreshKey,
  ]);

  /* =======================================================
     PLAYER SUMMARY
  ======================================================= */

  const playerSummary =
    useMemo(
      () =>
        getQuizPlayerSummary(
          history,
        ),
      [history],
    );

  /* =======================================================
     ACHIEVEMENTS
  ======================================================= */

  const achievementSummary =
    useMemo(
      () =>
        getAchievementSummary(
          history,
        ),
      [history],
    );

  /* =======================================================
     CATEGORY MASTERY
  ======================================================= */

  const mastery =
    useMemo(
      () =>
        getCategoryMastery(
          history,
        ),
      [history],
    );

  /* =======================================================
     PLAYER INFO
  ======================================================= */

  const playerName =
    getPlayerName(
      profile,
    );

  const playerInitial =
    getPlayerInitial(
      playerName,
    );

  const lifetimeXp =
    getLifetimeXp(
      profile,
    );

  const level =
    getPlayerLevel(
      profile,
      lifetimeXp,
    );

  const currentLevelXp =
    getCurrentLevelXp(
      profile,
      lifetimeXp,
      level,
    );

  const xpPerLevel = 100;

  const remainingXp =
    Math.max(
      0,
      xpPerLevel -
        currentLevelXp,
    );

  const levelProgress =
    clamp(
      Math.round(
        (currentLevelXp /
          xpPerLevel) *
          100,
      ),
      0,
      100,
    );

  const streak =
    getPlayerStreak(
      profile,
    );

  const rank =
    getPlayerRank(
      level,
    );

  const RankIcon =
    rank.icon;

  /* =======================================================
     STRONGEST TOPIC
  ======================================================= */

  const strongestTopic =
    playerSummary
      .strongestCategory
      ?.category ||
    "Not available";

  const strongestScore =
    playerSummary
      .strongestCategory
      ?.bestAccuracy ||
    0;

  /* =======================================================
     PRACTICE TOPIC
  ======================================================= */

  const practiceTopic =
    playerSummary
      .weakestCategory
      ?.category ||
    "Complete more quizzes";

  const practiceAverage =
    playerSummary
      .weakestCategory
      ?.averageAccuracy ||
    0;

  /* =======================================================
     MASTERY SORT
  ======================================================= */

  const visibleMastery =
    useMemo(() => {
      return [
        ...mastery,
      ]
        .sort(
          (
            first,
            second,
          ) => {
            if (
              first.unlocked !==
              second.unlocked
            ) {
              return first.unlocked
                ? -1
                : 1;
            }

            return (
              second.progress -
              first.progress
            );
          },
        )
        .slice(
          0,
          6,
        );
    }, [mastery]);

  return (
    <section
      className="
        mt-24
        overflow-hidden
        rounded-[28px]
        border
        border-[var(--border)]
        bg-[var(--panel-bg)]
        shadow-[var(--shadow-small)]
      "
    >
      {/* =================================================
          TOP ACCENT
      ================================================= */}

      <div
        className="
          h-[3px]
          w-full
          bg-gradient-to-r
          from-[#8dfb56]
          via-[#65d8ff]
          to-transparent
        "
      />

      <div
        className="
          p-5

          sm:p-7

          lg:p-8
        "
      >
        {/* =================================================
            HEADER
        ================================================= */}

        <div
          className="
            flex
            flex-col
            gap-6

            lg:flex-row
            lg:items-start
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
              &gt; player_profile
            </p>

            <p
              className="
                mt-2
                max-w-lg
                text-sm
                leading-6
                text-[var(--text-secondary)]
              "
            >
              Your QuizMaster
              progression, skill
              mastery and learning
              performance.
            </p>
          </div>

          {typeof onEdit ===
            "function" && (
            <motion.button
              type="button"
              onClick={onEdit}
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
                border-[#8dfb56]/25
                bg-[#8dfb56]/7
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
              <FaEdit />

              Edit Profile
            </motion.button>
          )}
        </div>

        {/* =================================================
            PLAYER IDENTITY
        ================================================= */}

        <div
          className="
            mt-8
            grid
            gap-7

            xl:grid-cols-[1fr_360px]
          "
        >
          <div
            className="
              flex
              flex-col
              gap-5

              sm:flex-row
              sm:items-center
            "
          >
            {/* Avatar */}

            <motion.div
              whileHover={{
                rotate: 3,
                scale: 1.03,
              }}
              className="
                flex
                h-24
                w-24
                shrink-0
                items-center
                justify-center
                rounded-[24px]
                border
                border-[#8dfb56]/30
                bg-[#8dfb56]/10
                text-4xl
                font-black
                text-[#4fb728]
                shadow-[0_0_35px_rgba(141,251,86,.10)]

                dark:text-[#8dfb56]
              "
            >
              {playerInitial}
            </motion.div>

            <div
              className="
                min-w-0
              "
            >
              <h2
                className="
                  truncate
                  text-3xl
                  font-black
                  tracking-tight

                  sm:text-4xl
                "
              >
                {playerName}
              </h2>

              <div
                className="
                  mt-3
                  flex
                  flex-wrap
                  gap-2
                "
              >
                <span
                  className="
                    inline-flex
                    items-center
                    gap-1.5
                    rounded-lg
                    border
                    border-[#8dfb56]/25
                    bg-[#8dfb56]/7
                    px-3
                    py-1.5
                    font-terminal
                    text-[9px]
                    font-black
                    uppercase
                    tracking-[0.08em]
                    text-[#4fb728]

                    dark:text-[#8dfb56]
                  "
                >
                  <FaStar />

                  Level {level}
                </span>

                <span
                  className="
                    inline-flex
                    items-center
                    gap-1.5
                    rounded-lg
                    border
                    border-[#65d8ff]/25
                    bg-[#65d8ff]/7
                    px-3
                    py-1.5
                    font-terminal
                    text-[9px]
                    font-black
                    uppercase
                    tracking-[0.08em]
                    text-[#168fbd]

                    dark:text-[#65d8ff]
                  "
                >
                  <RankIcon />

                  {rank.name}
                </span>
              </div>

              <p
                className="
                  mt-4
                  max-w-2xl
                  text-sm
                  leading-7
                  text-[var(--text-secondary)]
                "
              >
                {remainingXp} XP
                remaining before Level{" "}
                {level + 1}. Complete
                quizzes, daily
                challenges and mastery
                missions to continue
                progressing.
              </p>
            </div>
          </div>

          {/* Rank panel */}

          <div
            className="
              rounded-2xl
              border
              border-[#8dfb56]/15
              bg-[#8dfb56]/[0.035]
              p-5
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
                    font-terminal
                    text-[9px]
                    font-black
                    uppercase
                    tracking-[0.12em]
                    text-[var(--text-secondary)]
                  "
                >
                  Current rank
                </p>

                <p
                  className="
                    mt-2
                    text-xl
                    font-black
                  "
                >
                  {rank.name}
                </p>
              </div>

              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-xl
                  bg-[#8dfb56]/10
                  text-xl
                  text-[#4fb728]

                  dark:text-[#8dfb56]
                "
              >
                <RankIcon />
              </div>
            </div>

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
                  Level progress
                </span>

                <span
                  className="
                    font-terminal
                    text-[10px]
                    font-black
                    text-[#4fb728]

                    dark:text-[#8dfb56]
                  "
                >
                  {currentLevelXp}
                  /
                  {xpPerLevel}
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
            </div>
          </div>
        </div>

        {/* =================================================
            MAIN STATS
        ================================================= */}

        <div
          className="
            mt-8
            grid
            grid-cols-2
            gap-3

            lg:grid-cols-4
          "
        >
          <ProfileStat
            icon={FaStar}
            value={lifetimeXp}
            label="Lifetime XP"
            helper={`Level ${level}`}
          />

          <ProfileStat
            icon={FaFire}
            value={`${streak}d`}
            label="Learning Streak"
            helper="Current activity streak"
          />

          <ProfileStat
            icon={FaBookOpen}
            value={
              playerSummary
                .quizzesCompleted
            }
            label="Quizzes Completed"
            helper={`${playerSummary.questionsAnswered} questions answered`}
          />

          <ProfileStat
            icon={FaBullseye}
            value={`${playerSummary.bestAccuracy}%`}
            label="Best Accuracy"
            helper={`${playerSummary.averageAccuracy}% average`}
          />
        </div>

        {/* =================================================
            SECONDARY ANALYTICS
        ================================================= */}

        <div
          className="
            mt-7
            grid
            gap-4

            md:grid-cols-2

            xl:grid-cols-4
          "
        >
          <InfoCard
            eyebrow="Strongest topic"
            value={strongestTopic}
            description={
              strongestScore > 0
                ? `${strongestScore}% best accuracy`
                : "Complete a quiz to discover your strongest topic."
            }
            icon={FaTrophy}
          />

          <InfoCard
            eyebrow="Practice next"
            value={practiceTopic}
            description={
              practiceAverage > 0
                ? `${practiceAverage}% current average`
                : "More quiz attempts will improve recommendations."
            }
            icon={FaChartLine}
          />

          <InfoCard
            eyebrow="Category progress"
            value={`${playerSummary.completedCategories}/${playerSummary.totalCategories}`}
            description={`${playerSummary.libraryCompletion}% of the quiz library explored.`}
            icon={FaLayerGroup}
          />

          <InfoCard
            eyebrow="Achievements"
            value={`${achievementSummary.unlocked}/${achievementSummary.total}`}
            description={`${achievementSummary.progress}% registry completion.`}
            icon={FaAward}
          />
        </div>

        {/* =================================================
            CATEGORY LIBRARY PROGRESS
        ================================================= */}

        <div
          className="
            mt-7
            rounded-2xl
            border
            border-[var(--border)]
            bg-[var(--panel-muted)]
            p-5
          "
        >
          <div
            className="
              flex
              flex-col
              gap-3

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
                  tracking-[0.12em]
                  text-[#4fb728]

                  dark:text-[#8dfb56]
                "
              >
                &gt; library_progress
              </p>

              <h3
                className="
                  mt-2
                  text-lg
                  font-black
                "
              >
                Frontend challenge
                completion
              </h3>
            </div>

            <p
              className="
                text-2xl
                font-black
                text-[#4fb728]

                dark:text-[#8dfb56]
              "
            >
              {
                playerSummary.libraryCompletion
              }
              %
            </p>
          </div>

          <div
            className="
              mt-4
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
                width: `${playerSummary.libraryCompletion}%`,
              }}
              transition={{
                duration: 0.8,
              }}
              className="
                h-full
                rounded-full
                bg-gradient-to-r
                from-[#8dfb56]
                to-[#65d8ff]
              "
            />
          </div>

          <div
            className="
              mt-3
              flex
              flex-wrap
              items-center
              justify-between
              gap-3
              text-xs
              text-[var(--text-secondary)]
            "
          >
            <span>
              {
                playerSummary.completedCategories
              }{" "}
              categories completed
            </span>

            <span>
              {
                playerSummary.totalCategories -
                playerSummary.completedCategories
              }{" "}
              remaining
            </span>
          </div>
        </div>

        {/* =================================================
            LOWER GRID
        ================================================= */}

        <div
          className="
            mt-7
            grid
            gap-5

            xl:grid-cols-2
          "
        >
          {/* ===============================================
              MASTERY
          =============================================== */}

          <div
            className="
              rounded-2xl
              border
              border-[var(--border)]
              bg-[var(--panel-bg)]
              p-5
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
                    font-terminal
                    text-[9px]
                    font-black
                    uppercase
                    tracking-[0.12em]
                    text-[#4fb728]

                    dark:text-[#8dfb56]
                  "
                >
                  &gt; skill_mastery
                </p>

                <h3
                  className="
                    mt-2
                    text-lg
                    font-black
                  "
                >
                  Category mastery
                </h3>
              </div>

              <FaCode
                className="
                  text-[#4fb728]

                  dark:text-[#8dfb56]
                "
              />
            </div>

            <div
              className="
                mt-5
                grid
                gap-2

                sm:grid-cols-2
              "
            >
              {visibleMastery.map(
                (
                  item,
                  index,
                ) => (
                  <MasteryItem
                    key={
                      item.category
                    }
                    item={item}
                    index={index}
                  />
                ),
              )}
            </div>

            {mastery.length > 6 && (
              <p
                className="
                  mt-4
                  text-center
                  font-terminal
                  text-[9px]
                  font-black
                  uppercase
                  tracking-wider
                  text-[var(--text-secondary)]
                "
              >
                Showing top 6 of{" "}
                {mastery.length} skill
                categories
              </p>
            )}
          </div>

          {/* ===============================================
              RECENT ACHIEVEMENTS
          =============================================== */}

          <div
            className="
              rounded-2xl
              border
              border-[var(--border)]
              bg-[var(--panel-bg)]
              p-5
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
                    font-terminal
                    text-[9px]
                    font-black
                    uppercase
                    tracking-[0.12em]
                    text-[#4fb728]

                    dark:text-[#8dfb56]
                  "
                >
                  &gt; recent_unlocks
                </p>

                <h3
                  className="
                    mt-2
                    text-lg
                    font-black
                  "
                >
                  Recent achievements
                </h3>
              </div>

              <FaTrophy
                className="
                  text-[#4fb728]

                  dark:text-[#8dfb56]
                "
              />
            </div>

            {achievementSummary
              .recentAchievements
              ?.length > 0 ? (
              <div
                className="
                  mt-5
                  space-y-2
                "
              >
                {achievementSummary.recentAchievements.map(
                  (
                    achievement,
                  ) => (
                    <RecentAchievement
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
            ) : (
              <div
                className="
                  mt-5
                  rounded-xl
                  border
                  border-dashed
                  border-[var(--border)]
                  bg-[var(--panel-muted)]
                  p-6
                  text-center
                "
              >
                <FaTrophy
                  className="
                    mx-auto
                    text-xl
                    text-[var(--text-secondary)]
                  "
                />

                <p
                  className="
                    mt-3
                    text-sm
                    font-black
                  "
                >
                  No badges unlocked
                  yet
                </p>

                <p
                  className="
                    mt-2
                    text-xs
                    leading-5
                    text-[var(--text-secondary)]
                  "
                >
                  Complete challenges
                  and achievements will
                  appear here.
                </p>
              </div>
            )}

            <div
              className="
                mt-4
                grid
                grid-cols-2
                gap-2
              "
            >
              <div
                className="
                  rounded-xl
                  border
                  border-[var(--border)]
                  bg-[var(--panel-muted)]
                  p-3
                  text-center
                "
              >
                <p
                  className="
                    text-lg
                    font-black
                  "
                >
                  {
                    achievementSummary.unlocked
                  }
                </p>

                <p
                  className="
                    mt-1
                    font-terminal
                    text-[8px]
                    font-black
                    uppercase
                    text-[var(--text-secondary)]
                  "
                >
                  Unlocked
                </p>
              </div>

              <div
                className="
                  rounded-xl
                  border
                  border-[var(--border)]
                  bg-[var(--panel-muted)]
                  p-3
                  text-center
                "
              >
                <p
                  className="
                    text-lg
                    font-black
                  "
                >
                  {
                    achievementSummary.totalRewards
                  }
                </p>

                <p
                  className="
                    mt-1
                    font-terminal
                    text-[8px]
                    font-black
                    uppercase
                    text-[var(--text-secondary)]
                  "
                >
                  Badge XP
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================
            FOOTER STATUS
        ================================================= */}

        <div
          className="
            mt-7
            flex
            flex-col
            gap-3
            rounded-xl
            border
            border-[#8dfb56]/15
            bg-[#8dfb56]/[0.035]
            p-4

            sm:flex-row
            sm:items-center
            sm:justify-between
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
                h-9
                w-9
                items-center
                justify-center
                rounded-lg
                bg-[#8dfb56]/10
                text-[#4fb728]

                dark:text-[#8dfb56]
              "
            >
              <FaCheckCircle />
            </div>

            <div>
              <p
                className="
                  text-sm
                  font-black
                "
              >
                Player profile synced
              </p>

              <p
                className="
                  mt-0.5
                  text-xs
                  text-[var(--text-secondary)]
                "
              >
                Quiz history and
                achievements are
                reflected automatically.
              </p>
            </div>
          </div>

          <p
            className="
              font-terminal
              text-[9px]
              font-black
              uppercase
              tracking-[0.12em]
              text-[#4fb728]

              dark:text-[#8dfb56]
            "
          >
            status: active
          </p>
        </div>
      </div>
    </section>
  );
}

export default ProfileCard;