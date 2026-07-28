import { motion } from "framer-motion";

import {
  FaBolt,
  FaCheck,
  FaChevronRight,
  FaFire,
  FaMedal,
  FaPen,
  FaShieldAlt,
  FaStar,
  FaTerminal,
  FaTrophy,
} from "react-icons/fa";

import {
  achievements,
  getUnlockedAchievements,
} from "../../utils/achievementStorage";

const XP_PER_LEVEL = 100;

function ProfileCard({
  profile,
  onEdit,
}) {
  const safeProfile = {
    name:
      profile?.name ||
      "Quiz Player",

    xp:
      Number(profile?.xp) || 0,

    level:
      Number(profile?.level) || 1,

    totalQuizzes:
      Number(
        profile?.totalQuizzes,
      ) || 0,

    bestPercentage:
      Number(
        profile?.bestPercentage,
      ) || 0,

    streak:
      Number(profile?.streak) || 0,
  };

  const currentLevelXp =
    safeProfile.xp %
    XP_PER_LEVEL;

  const nextLevel =
    safeProfile.level + 1;

  const xpRemaining =
    XP_PER_LEVEL -
    currentLevelXp;

  const progressPercentage =
    (currentLevelXp /
      XP_PER_LEVEL) *
    100;

  const playerInitial =
    safeProfile.name
      .trim()
      .charAt(0)
      .toUpperCase() ||
    "Q";

  const rank =
    getPlayerRank(
      safeProfile.level,
    );

  const unlockedIds =
    getUnlockedAchievements();

  const unlockedBadges =
    achievements.filter(
      (achievement) =>
        unlockedIds.includes(
          achievement.id,
        ),
    );

  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 24,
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
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-terminal text-xs font-black uppercase tracking-[0.18em] text-[#4fb728] dark:text-[#8dfb56]">
            &gt; player.profile
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
            Player identity system
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--text-secondary)]">
            Review your player rank, experience,
            learning streak and unlocked progress
            badges.
          </p>
        </div>

        <button
          type="button"
          onClick={onEdit}
          className="flex items-center justify-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--panel-bg)] px-5 py-3.5 font-terminal text-xs font-black uppercase tracking-[0.1em] text-[var(--text-primary)] shadow-[var(--shadow-small)] transition hover:border-[#8dfb56]/35 hover:text-[#4fb728] dark:hover:text-[#8dfb56]"
        >
          <FaPen />

          Edit profile
        </button>
      </div>

      <div className="terminal-panel relative overflow-hidden rounded-2xl">
        <div className="noise-layer" />
        <div className="scan-line" />

        {/* Terminal header */}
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

              player_identity.json
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-[#38d890]/20 bg-[#38d890]/5 px-3 py-1.5 font-terminal text-[10px] font-black uppercase tracking-[0.12em] text-[#38d890]">
            <span className="h-2 w-2 rounded-full bg-[#38d890] shadow-[0_0_12px_#38d890]" />

            Profile verified
          </div>
        </div>

        <div className="relative p-5 sm:p-7 lg:p-8">
          <div className="grid gap-8 xl:grid-cols-[1fr_auto] xl:items-center">
            {/* Player identity */}
            <div className="grid gap-7 lg:grid-cols-[auto_1fr] lg:items-center">
              <div className="flex justify-center lg:justify-start">
                <motion.div
                  whileHover={{
                    scale: 1.04,
                    rotate: 2,
                  }}
                  className="relative"
                >
                  <div className="absolute inset-0 rounded-2xl bg-[#8dfb56]/20 blur-2xl" />

                  <div className="relative flex h-28 w-28 items-center justify-center rounded-2xl border border-[#8dfb56]/30 bg-[#8dfb56]/10 font-terminal text-4xl font-black text-[#8dfb56] shadow-[0_20px_55px_rgba(141,251,86,0.12)]">
                    {playerInitial}
                  </div>

                  <div className="absolute -bottom-3 -right-3 flex h-10 w-10 items-center justify-center rounded-xl border-4 border-[#070905] bg-[#ffbd59] text-[#211506] shadow-lg">
                    <FaStar />
                  </div>
                </motion.div>
              </div>

              <div className="text-center lg:text-left">
                <p className="font-terminal text-xs font-black uppercase tracking-[0.15em] text-[#8dfb56]">
                  &gt; identity.name
                </p>

                <h3 className="mt-3 text-3xl font-black text-white sm:text-4xl">
                  {safeProfile.name}
                </h3>

                <div className="mt-4 flex flex-wrap justify-center gap-3 lg:justify-start">
                  <StatusBadge
                    icon={FaShieldAlt}
                    label={`Level ${safeProfile.level}`}
                    className="border-[#c8a5ff]/25 bg-[#c8a5ff]/8 text-[#c8a5ff]"
                  />

                  <StatusBadge
                    icon={FaTrophy}
                    label={rank.title}
                    className={rank.className}
                  />
                </div>

                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
                  {xpRemaining} XP remaining before
                  Level {nextLevel}. Complete quizzes
                  and daily missions to continue
                  progressing.
                </p>
              </div>
            </div>

            {/* Circular XP ring */}
            <XpRing
              currentXp={
                currentLevelXp
              }
              totalXp={
                safeProfile.xp
              }
              level={
                safeProfile.level
              }
              percentage={
                progressPercentage
              }
            />
          </div>

          {/* Statistics */}
          <div className="mt-9 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <ProfileMetric
              icon={FaBolt}
              command="lifetime_xp"
              value={safeProfile.xp}
              label="Lifetime XP"
              accent="#8dfb56"
            />

            <ProfileMetric
              icon={FaFire}
              command="daily_streak"
              value={`${safeProfile.streak}d`}
              label="Learning streak"
              accent="#ffad55"
              animated
            />

            <ProfileMetric
              icon={FaTrophy}
              command="quiz_completed"
              value={
                safeProfile.totalQuizzes
              }
              label="Completed quizzes"
              accent="#65d8ff"
            />

            <ProfileMetric
              icon={FaMedal}
              command="best_accuracy"
              value={`${safeProfile.bestPercentage}%`}
              label="Best result"
              accent="#c8a5ff"
            />
          </div>

          {/* XP details */}
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            <ProfileValue
              label="Current level XP"
              value={`${currentLevelXp}/${XP_PER_LEVEL}`}
              description={`Level ${safeProfile.level} progression`}
              accent="#8dfb56"
            />

            <ProfileValue
              label="Lifetime XP"
              value={safeProfile.xp}
              description="Total accumulated experience"
              accent="#65d8ff"
            />

            <ProfileValue
              label="Next milestone"
              value={`Level ${nextLevel}`}
              description={`${xpRemaining} XP remaining`}
              accent="#ffbd59"
            />
          </div>

          {/* Badge preview */}
          <div className="mt-8 border-t border-white/10 pt-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-terminal text-xs font-black uppercase tracking-[0.15em] text-[#8dfb56]">
                  &gt; unlocked_badges
                </p>

                <h3 className="mt-2 text-2xl font-black text-white">
                  Achievement registry
                </h3>
              </div>

              <p className="font-terminal text-xs font-black uppercase tracking-[0.1em] text-slate-500">
                {unlockedBadges.length}/
                {achievements.length} verified
              </p>
            </div>

            {unlockedBadges.length >
            0 ? (
              <div className="mt-5 flex flex-wrap gap-3">
                {unlockedBadges
                  .slice(0, 5)
                  .map(
                    (
                      achievement,
                      index,
                    ) => (
                      <BadgeItem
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

                {unlockedBadges.length >
                  5 && (
                  <div className="flex min-h-14 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-4 font-terminal text-xs font-black text-slate-400">
                    +
                    {unlockedBadges.length -
                      5}

                    <FaChevronRight />
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-5 rounded-xl border border-dashed border-white/10 bg-white/[0.025] p-6 text-center">
                <FaMedal className="mx-auto text-2xl text-slate-600" />

                <p className="mt-3 font-terminal text-xs font-bold text-slate-500">
                  No badges have been verified yet.
                </p>

                <p className="mt-2 text-sm text-slate-600">
                  Complete your first quiz to unlock
                  the achievement registry.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function XpRing({
  currentXp,
  totalXp,
  level,
  percentage,
}) {
  const radius = 58;

  const circumference =
    2 * Math.PI * radius;

  const safePercentage =
    Math.min(
      Math.max(
        Number(percentage) || 0,
        0,
      ),
      100,
    );

  const progressOffset =
    circumference -
    (safePercentage / 100) *
      circumference;

  return (
    <div className="flex justify-center">
      <div className="relative h-48 w-48">
        <div className="absolute inset-7 rounded-full bg-[#8dfb56]/10 blur-3xl" />

        <svg
          viewBox="0 0 140 140"
          className="relative h-full w-full -rotate-90"
        >
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="transparent"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="9"
          />

          <motion.circle
            cx="70"
            cy="70"
            r={radius}
            fill="transparent"
            stroke="#8dfb56"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={
              circumference
            }
            initial={{
              strokeDashoffset:
                circumference,
            }}
            whileInView={{
              strokeDashoffset:
                progressOffset,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 1.2,
              ease: "easeOut",
            }}
            style={{
              filter:
                "drop-shadow(0 0 8px rgba(141,251,86,0.35))",
            }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <motion.p
            initial={{
              opacity: 0,
              scale: 0.7,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              delay: 0.45,
            }}
            className="font-terminal text-4xl font-black text-white"
          >
            {currentXp}
          </motion.p>

          <p className="mt-1 font-terminal text-[10px] font-black uppercase tracking-[0.1em] text-slate-500">
            / {XP_PER_LEVEL} XP
          </p>

          <span className="mt-3 rounded-lg border border-[#8dfb56]/20 bg-[#8dfb56]/7 px-3 py-1 font-terminal text-[9px] font-black uppercase tracking-[0.1em] text-[#8dfb56]">
            Level {level}
          </span>
        </div>

        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/10 bg-[#0d1109] px-3 py-1.5 font-terminal text-[9px] font-black uppercase tracking-[0.08em] text-slate-400 shadow-lg">
          {totalXp} lifetime XP
        </div>
      </div>
    </div>
  );
}

function ProfileMetric({
  icon: Icon,
  command,
  value,
  label,
  accent,
  animated = false,
}) {
  return (
    <motion.div
      whileHover={{
        y: -5,
      }}
      className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.035] p-5"
    >
      <div
        className="absolute inset-x-0 top-0 h-[2px]"
        style={{
          backgroundColor:
            accent,
        }}
      />

      <motion.div
        animate={
          animated
            ? {
                scale: [
                  1,
                  1.15,
                  1,
                ],
                rotate: [
                  0,
                  -5,
                  5,
                  0,
                ],
              }
            : undefined
        }
        transition={
          animated
            ? {
                duration: 1.8,
                repeat: Infinity,
              }
            : undefined
        }
      >
        <Icon
          className="text-xl"
          style={{
            color: accent,
          }}
        />
      </motion.div>

      <p className="mt-4 font-terminal text-[9px] font-black uppercase tracking-[0.1em] text-slate-600">
        &gt; {command}
      </p>

      <p className="mt-2 font-terminal text-2xl font-black text-white">
        {value}
      </p>

      <p className="mt-1 text-xs text-slate-500">
        {label}
      </p>
    </motion.div>
  );
}

function ProfileValue({
  label,
  value,
  description,
  accent,
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.025] p-5">
      <p className="font-terminal text-[9px] font-black uppercase tracking-[0.12em] text-slate-600">
        {label}
      </p>

      <p
        className="mt-3 font-terminal text-xl font-black"
        style={{
          color: accent,
        }}
      >
        {value}
      </p>

      <p className="mt-2 text-xs leading-5 text-slate-500">
        {description}
      </p>
    </div>
  );
}

function StatusBadge({
  icon: Icon,
  label,
  className,
}) {
  return (
    <div
      className={`flex items-center gap-2 rounded-lg border px-3 py-2 font-terminal text-xs font-black ${className}`}
    >
      <Icon />

      {label}
    </div>
  );
}

function BadgeItem({
  achievement,
  index,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.85,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        delay:
          index * 0.08,
      }}
      whileHover={{
        y: -4,
        scale: 1.03,
      }}
      title={
        achievement.description
      }
      className="flex min-h-14 items-center gap-3 rounded-xl border border-[#8dfb56]/20 bg-[#8dfb56]/6 px-4"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#8dfb56]/25 bg-[#8dfb56]/10 text-[#8dfb56]">
        <FaCheck />
      </div>

      <div>
        <p className="font-terminal text-xs font-black text-white">
          {achievement.title}
        </p>

        <p className="mt-1 font-terminal text-[8px] font-black uppercase tracking-[0.1em] text-[#8dfb56]">
          Verified
        </p>
      </div>
    </motion.div>
  );
}

function getPlayerRank(level) {
  if (level >= 15) {
    return {
      title: "Legend",
      className:
        "border-[#ffbd59]/25 bg-[#ffbd59]/8 text-[#ffbd59]",
    };
  }

  if (level >= 10) {
    return {
      title: "Master",
      className:
        "border-[#ff675f]/25 bg-[#ff675f]/8 text-[#ff817a]",
    };
  }

  if (level >= 5) {
    return {
      title: "Explorer",
      className:
        "border-[#65d8ff]/25 bg-[#65d8ff]/8 text-[#65d8ff]",
    };
  }

  return {
    title: "Beginner",
    className:
      "border-[#38d890]/25 bg-[#38d890]/8 text-[#38d890]",
  };
}

export default ProfileCard;