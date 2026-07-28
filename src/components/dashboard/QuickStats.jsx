import { motion } from "framer-motion";

import {
  FaBolt,
  FaBullseye,
  FaFire,
  FaMedal,
  FaTerminal,
  FaTrophy,
} from "react-icons/fa";

function QuickStats({
  profile,
}) {
  const stats = [
    {
      id: "xp",
      command:
        "get_lifetime_xp",
      label: "Lifetime XP",
      value:
        Number(profile?.xp) || 0,
      icon: FaBolt,
      accent: "#8dfb56",
      helper:
        "Total experience earned",
    },

    {
      id: "streak",
      command:
        "get_daily_streak",
      label: "Daily streak",
      value: `${
        Number(profile?.streak) || 0
      }d`,
      icon: FaFire,
      accent: "#ffad55",
      helper:
        "Consecutive learning days",
    },

    {
      id: "completed",
      command:
        "get_completed_quizzes",
      label: "Completed",
      value:
        Number(
          profile?.totalQuizzes,
        ) || 0,
      icon: FaTrophy,
      accent: "#65d8ff",
      helper:
        "Successful quiz sessions",
    },

    {
      id: "best",
      command:
        "get_best_accuracy",
      label: "Best accuracy",
      value: `${
        Number(
          profile?.bestPercentage,
        ) || 0
      }%`,
      icon: FaMedal,
      accent: "#c8a5ff",
      helper:
        "Highest recorded result",
    },
  ];

  return (
    <section>
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#8dfb56]/20 bg-[#8dfb56]/7 text-[#8dfb56]">
          <FaTerminal />
        </div>

        <div>
          <p className="font-terminal text-xs font-black uppercase tracking-[0.16em] text-[#4fb728] dark:text-[#8dfb56]">
            performance.metrics
          </p>

          <h3 className="mt-1 text-xl font-black">
            Runtime statistics
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(
          (
            stat,
            index,
          ) => {
            const Icon =
              stat.icon;

            return (
              <motion.article
                key={stat.id}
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
                className="group relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--panel-bg)] p-5 shadow-[var(--shadow-small)] backdrop-blur-xl"
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                  style={{
                    backgroundColor:
                      stat.accent,
                  }}
                />

                <div className="flex items-start justify-between gap-4">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-lg border"
                    style={{
                      color:
                        stat.accent,

                      borderColor:
                        `${stat.accent}35`,

                      backgroundColor:
                        `${stat.accent}12`,
                    }}
                  >
                    <Icon />
                  </div>

                  <FaBullseye className="text-xs text-[var(--text-muted)] opacity-40 transition group-hover:opacity-100" />
                </div>

                <p className="mt-5 font-terminal text-[10px] font-black uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  &gt; {stat.command}
                </p>

                <p className="mt-3 font-terminal text-3xl font-black text-[var(--text-primary)]">
                  {stat.value}
                </p>

                <p className="mt-2 text-sm font-black text-[var(--text-primary)]">
                  {stat.label}
                </p>

                <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
                  {stat.helper}
                </p>
              </motion.article>
            );
          },
        )}
      </div>
    </section>
  );
}

export default QuickStats;