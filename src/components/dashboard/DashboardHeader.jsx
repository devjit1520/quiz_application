import { motion } from "framer-motion";

import {
  FaBolt,
  FaCodeBranch,
  FaFire,
  FaShieldAlt,
  FaTerminal,
} from "react-icons/fa";

const XP_PER_LEVEL = 100;

function DashboardHeader({
  profile,
}) {
  const safeProfile = {
    name:
      profile?.name ||
      "Quiz Player",

    xp:
      Number(profile?.xp) || 0,

    level:
      Number(profile?.level) || 1,

    streak:
      Number(profile?.streak) || 0,

    totalQuizzes:
      Number(
        profile?.totalQuizzes,
      ) || 0,
  };

  const firstName =
    safeProfile.name
      .trim()
      .split(" ")[0] ||
    "Player";

  const currentLevelXp =
    safeProfile.xp %
    XP_PER_LEVEL;

  const progress =
    Math.min(
      Math.max(
        currentLevelXp,
        0,
      ),
      100,
    );

  const rank =
    getRank(
      safeProfile.level,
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
        amount: 0.2,
      }}
      transition={{
        duration: 0.5,
      }}
      className="terminal-panel relative overflow-hidden rounded-2xl"
    >
      <div className="noise-layer" />
      <div className="scan-line" />

      {/* Terminal top bar */}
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

            player-session.exe
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-[#8dfb56]/15 bg-[#8dfb56]/5 px-3 py-1.5 font-terminal text-[10px] font-black uppercase tracking-[0.12em] text-[#8dfb56]">
          <span className="h-2 w-2 rounded-full bg-[#8dfb56] shadow-[0_0_12px_#8dfb56]" />

          Session active
        </div>
      </div>

      <div className="relative p-6 sm:p-8">
        <div className="grid gap-8 xl:grid-cols-[1fr_auto] xl:items-center">
          {/* Player greeting */}
          <div>
            <p className="font-terminal text-xs font-black uppercase tracking-[0.18em] text-[#8dfb56]">
              &gt; welcome_back
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
              Hello, {firstName}.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
              Your learning session is ready.
              Continue completing challenges to
              increase XP, maintain your streak
              and unlock higher player ranks.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <StatusBadge
                icon={FaShieldAlt}
                label="Rank"
                value={rank}
                className="border-[#c8a5ff]/20 bg-[#c8a5ff]/8 text-[#c8a5ff]"
              />

              <StatusBadge
                icon={FaCodeBranch}
                label="Completed"
                value={
                  safeProfile.totalQuizzes
                }
                className="border-[#65d8ff]/20 bg-[#65d8ff]/8 text-[#65d8ff]"
              />
            </div>
          </div>

          {/* Main stats */}
          <div className="grid grid-cols-3 gap-3">
            <HeaderStat
              icon={FaBolt}
              value={safeProfile.xp}
              label="Lifetime XP"
              className="text-[#8dfb56]"
            />

            <HeaderStat
              icon={FaFire}
              value={`${safeProfile.streak}d`}
              label="Streak"
              className="text-[#ffad55]"
              animateIcon
            />

            <HeaderStat
              icon={FaShieldAlt}
              value={safeProfile.level}
              label="Level"
              className="text-[#c8a5ff]"
            />
          </div>
        </div>

        {/* Level progress */}
        <div className="mt-8 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-terminal text-xs font-black uppercase tracking-[0.14em] text-slate-500">
                level_progress
              </p>

              <p className="mt-2 font-terminal text-sm font-bold text-slate-300">
                Level {safeProfile.level}
                <span className="mx-2 text-[#8dfb56]">
                  →
                </span>
                Level{" "}
                {safeProfile.level + 1}
              </p>
            </div>

            <p className="font-terminal text-sm font-black text-[#8dfb56]">
              {currentLevelXp}/
              {XP_PER_LEVEL} XP
            </p>
          </div>

          <div className="mt-4 h-3 overflow-hidden rounded-sm border border-white/10 bg-black/30">
            <motion.div
              initial={{
                width: 0,
              }}
              whileInView={{
                width: `${progress}%`,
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

          <div className="mt-3 flex justify-between font-terminal text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
            <span>
              {currentLevelXp} earned
            </span>

            <span>
              {XP_PER_LEVEL -
                currentLevelXp}{" "}
              remaining
            </span>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function HeaderStat({
  icon: Icon,
  value,
  label,
  className,
  animateIcon = false,
}) {
  return (
    <motion.div
      whileHover={{
        y: -4,
      }}
      className="min-w-0 rounded-xl border border-white/10 bg-white/[0.035] p-4 text-center"
    >
      <motion.div
        animate={
          animateIcon
            ? {
                scale: [
                  1,
                  1.15,
                  1,
                ],
              }
            : undefined
        }
        transition={
          animateIcon
            ? {
                duration: 1.7,
                repeat: Infinity,
              }
            : undefined
        }
      >
        <Icon
          className={`mx-auto text-lg ${className}`}
        />
      </motion.div>

      <p className="mt-3 truncate font-terminal text-xl font-black text-white">
        {value}
      </p>

      <p className="mt-1 font-terminal text-[9px] font-black uppercase tracking-[0.08em] text-slate-500">
        {label}
      </p>
    </motion.div>
  );
}

function StatusBadge({
  icon: Icon,
  label,
  value,
  className,
}) {
  return (
    <div
      className={`flex items-center gap-3 rounded-lg border px-3 py-2 ${className}`}
    >
      <Icon />

      <p className="font-terminal text-xs font-bold">
        <span className="opacity-60">
          {label}:
        </span>{" "}
        {value}
      </p>
    </div>
  );
}

function getRank(level) {
  if (level >= 15) {
    return "Legend";
  }

  if (level >= 10) {
    return "Master";
  }

  if (level >= 5) {
    return "Explorer";
  }

  return "Beginner";
}

export default DashboardHeader;