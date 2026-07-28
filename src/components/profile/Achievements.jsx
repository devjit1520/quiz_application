import {
  useMemo,
} from "react";

import {
  motion,
} from "framer-motion";

import {
  FaBolt,
  FaCheck,
  FaFire,
  FaLock,
  FaMedal,
  FaShieldAlt,
  FaStar,
  FaTerminal,
  FaTrophy,
} from "react-icons/fa";

import {
  achievements,
  getUnlockedAchievements,
} from "../../utils/achievementStorage";

const achievementIcons = {
  trophy: FaTrophy,
  medal: FaMedal,
  star: FaStar,
  bolt: FaBolt,
  fire: FaFire,
  shield: FaShieldAlt,
};

function Achievements({
  refreshKey = 0,
}) {
  const unlockedIds =
    useMemo(
      () =>
        getUnlockedAchievements(),
      [refreshKey],
    );

  const unlockedCount =
    achievements.filter(
      (achievement) =>
        unlockedIds.includes(
          achievement.id,
        ),
    ).length;

  const totalAchievements =
    achievements.length;

  const completionPercentage =
    totalAchievements > 0
      ? Math.round(
          (unlockedCount /
            totalAchievements) *
            100,
        )
      : 0;

  const remainingAchievements =
    Math.max(
      totalAchievements -
        unlockedCount,
      0,
    );

  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 25,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: 0.5,
      }}
      className="mt-24"
    >
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-terminal text-xs font-black uppercase tracking-[0.18em] text-[#4fb728] dark:text-[#8dfb56]">
            &gt; achievements.registry
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
            Badge unlock system
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--text-secondary)]">
            Complete quizzes, increase your
            accuracy and maintain learning
            streaks to unlock progress badges.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <AchievementSummary
            label="Unlocked"
            value={unlockedCount}
            accent="#8dfb56"
          />

          <AchievementSummary
            label="Remaining"
            value={
              remainingAchievements
            }
            accent="#ffad55"
          />

          <AchievementSummary
            label="Progress"
            value={`${completionPercentage}%`}
            accent="#65d8ff"
          />
        </div>
      </div>

      <div className="terminal-panel relative overflow-hidden rounded-2xl">
        <div className="noise-layer" />
        <div className="scan-line" />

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

              badge_registry.json
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-[#8dfb56]/15 bg-[#8dfb56]/5 px-3 py-1.5 font-terminal text-[10px] font-black uppercase tracking-[0.12em] text-[#8dfb56]">
            <span className="h-2 w-2 rounded-full bg-[#8dfb56] shadow-[0_0_12px_#8dfb56]" />

            {unlockedCount}/
            {totalAchievements} unlocked
          </div>
        </div>

        <div className="relative p-5 sm:p-7">
          <div>
            <div className="flex items-center justify-between gap-4 font-terminal text-[10px] font-black uppercase tracking-[0.12em]">
              <span className="text-slate-500">
                Registry completion
              </span>

              <span className="text-[#8dfb56]">
                {completionPercentage}%
              </span>
            </div>

            <div className="mt-3 h-3 overflow-hidden rounded-sm border border-white/10 bg-black/30">
              <motion.div
                initial={{
                  width: 0,
                }}
                whileInView={{
                  width: `${completionPercentage}%`,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                }}
                className="relative h-full bg-[#8dfb56]"
              >
                <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)]" />
              </motion.div>
            </div>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {achievements.map(
              (
                achievement,
                index,
              ) => {
                const isUnlocked =
                  unlockedIds.includes(
                    achievement.id,
                  );

                return (
                  <AchievementCard
                    key={
                      achievement.id
                    }
                    achievement={
                      achievement
                    }
                    unlocked={
                      isUnlocked
                    }
                    index={index}
                  />
                );
              },
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function AchievementCard({
  achievement,
  unlocked,
  index,
}) {
  const Icon =
    achievementIcons[
      achievement.icon
    ] || FaMedal;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 20,
        scale: 0.97,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        delay:
          index * 0.06,
        duration: 0.4,
      }}
      whileHover={{
        y: unlocked
          ? -6
          : -3,
      }}
      className={`group relative overflow-hidden rounded-xl border p-5 transition ${
        unlocked
          ? "border-[#8dfb56]/30 bg-[#8dfb56]/6 shadow-[0_14px_38px_rgba(141,251,86,0.07)]"
          : "border-white/8 bg-white/[0.025]"
      }`}
    >
      {unlocked && (
        <motion.div
          animate={{
            opacity: [
              0.25,
              0.65,
              0.25,
            ],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
          }}
          className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#8dfb56]/10 blur-3xl"
        />
      )}

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <motion.div
            animate={
              unlocked
                ? {
                    y: [
                      0,
                      -4,
                      0,
                    ],
                  }
                : undefined
            }
            transition={
              unlocked
                ? {
                    duration: 2.2,
                    repeat: Infinity,
                  }
                : undefined
            }
            className={`flex h-14 w-14 items-center justify-center rounded-xl border text-xl ${
              unlocked
                ? "border-[#8dfb56]/30 bg-[#8dfb56]/10 text-[#8dfb56]"
                : "border-white/10 bg-white/5 text-slate-600"
            }`}
          >
            {unlocked ? (
              <Icon />
            ) : (
              <FaLock />
            )}
          </motion.div>

          <span
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 font-terminal text-[9px] font-black uppercase tracking-[0.1em] ${
              unlocked
                ? "border-[#38d890]/25 bg-[#38d890]/8 text-[#38d890]"
                : "border-white/10 bg-white/5 text-slate-500"
            }`}
          >
            {unlocked ? (
              <>
                <FaCheck />
                Unlocked
              </>
            ) : (
              <>
                <FaLock />
                Locked
              </>
            )}
          </span>
        </div>

        <p
          className={`mt-5 font-terminal text-[10px] font-black uppercase tracking-[0.14em] ${
            unlocked
              ? "text-[#8dfb56]"
              : "text-slate-600"
          }`}
        >
          &gt; badge_
          {achievement.id}
        </p>

        <h3
          className={`mt-2 text-xl font-black ${
            unlocked
              ? "text-white"
              : "text-slate-400"
          }`}
        >
          {achievement.title}
        </h3>

        <p
          className={`mt-3 min-h-12 text-sm leading-6 ${
            unlocked
              ? "text-slate-400"
              : "text-slate-600"
          }`}
        >
          {achievement.description}
        </p>

        <div className="mt-5 border-t border-white/8 pt-4">
          <div className="flex items-center justify-between font-terminal text-[9px] font-black uppercase tracking-[0.1em]">
            <span className="text-slate-600">
              Registry status
            </span>

            <span
              className={
                unlocked
                  ? "text-[#8dfb56]"
                  : "text-slate-600"
              }
            >
              {unlocked
                ? "verified"
                : "pending"}
            </span>
          </div>

          <div className="mt-3 h-1.5 overflow-hidden rounded-sm bg-white/5">
            <motion.div
              initial={{
                width: 0,
              }}
              whileInView={{
                width: unlocked
                  ? "100%"
                  : "18%",
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay:
                  0.2 +
                  index * 0.04,
                duration: 0.7,
              }}
              className={
                unlocked
                  ? "h-full bg-[#8dfb56]"
                  : "h-full bg-slate-700"
              }
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function AchievementSummary({
  label,
  value,
  accent,
}) {
  return (
    <div className="min-w-24 rounded-xl border border-[var(--border)] bg-[var(--panel-bg)] px-4 py-3 text-center shadow-[var(--shadow-small)] backdrop-blur-xl">
      <p
        className="font-terminal text-xl font-black"
        style={{
          color: accent,
        }}
      >
        {value}
      </p>

      <p className="mt-1 font-terminal text-[9px] font-black uppercase tracking-[0.1em] text-[var(--text-muted)]">
        {label}
      </p>
    </div>
  );
}

export default Achievements;