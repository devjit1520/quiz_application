import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  FaArrowRight,
  FaBolt,
  FaCheck,
  FaClock,
  FaCode,
  FaFire,
  FaHtml5,
  FaJs,
  FaLayerGroup,
  FaPlay,
  FaReact,
  FaRocket,
  FaTerminal,
  FaTrophy,
} from "react-icons/fa";

const challengePresets = [
  {
    id: "javascript",
    category: "JavaScript",
    icon: FaJs,
    difficulty: "Medium",
    questions: 10,
    time: 20,
    reward: 150,
    accent: "text-[#ffbd59]",
    border:
      "border-[#ffbd59]/25",
    background:
      "bg-[#ffbd59]/10",
  },

  {
    id: "react",
    category: "React",
    icon: FaReact,
    difficulty: "Hard",
    questions: 8,
    time: 25,
    reward: 180,
    accent: "text-[#65d8ff]",
    border:
      "border-[#65d8ff]/25",
    background:
      "bg-[#65d8ff]/10",
  },

  {
    id: "html",
    category: "HTML",
    icon: FaHtml5,
    difficulty: "Easy",
    questions: 12,
    time: 15,
    reward: 110,
    accent: "text-[#ff8f5a]",
    border:
      "border-[#ff8f5a]/25",
    background:
      "bg-[#ff8f5a]/10",
  },
];

function HeroSection({
  totalCategories = 0,
  totalQuestions = 0,
  profile,
  onStartLearning,
  onViewDashboard,
}) {
  const [presetIndex, setPresetIndex] =
    useState(0);

  const activePreset =
    challengePresets[presetIndex];

  const playerXp =
    Number(profile?.xp) || 0;

  const playerLevel =
    Number(profile?.level) || 1;

  const playerStreak =
    Number(profile?.streak) || 0;

  const stats = useMemo(
    () => [
      {
        id: "categories",
        icon: FaLayerGroup,
        value: totalCategories,
        label: "Categories",
        helper: "Available",
        accent:
          "text-[#ff75bd]",
      },

      {
        id: "questions",
        icon: FaCode,
        value: totalQuestions,
        label: "Questions",
        helper: "Ready to solve",
        accent:
          "text-[#65d8ff]",
      },

      {
        id: "xp",
        icon: FaBolt,
        value: playerXp,
        label: "Lifetime XP",
        helper: "Keep learning",
        accent:
          "text-[#8dfb56]",
      },

      {
        id: "streak",
        icon: FaFire,
        value: `${playerStreak}d`,
        label: "Streak",
        helper: "Stay consistent",
        accent:
          "text-[#ffad55]",
      },

      {
        id: "level",
        icon: FaTrophy,
        value: playerLevel,
        label: "Current level",
        helper: "Player rank",
        accent:
          "text-[#c8a5ff]",
      },
    ],
    [
      playerLevel,
      playerStreak,
      playerXp,
      totalCategories,
      totalQuestions,
    ],
  );

  useEffect(() => {
    const intervalId =
      window.setInterval(() => {
        setPresetIndex(
          (previous) =>
            (previous + 1) %
            challengePresets.length,
        );
      }, 5500);

    return () => {
      window.clearInterval(
        intervalId,
      );
    };
  }, []);

  const handleLaunch = () => {
    if (
      typeof onStartLearning ===
      "function"
    ) {
      onStartLearning();
    }
  };

  return (
    <section className="relative pb-10 pt-4">


      <div className="relative mx-auto max-w-7xl">
        <div className="grid min-h-[690px] items-center gap-12 xl:grid-cols-[0.92fr_1.08fr] xl:gap-16">
          {/* ==================================================
              LEFT SIDE
          ================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: -34,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.65,
            }}
          >
            <div className="inline-flex items-center gap-3 rounded-full border border-[#8dfb56]/25 bg-[#8dfb56]/5 px-4 py-2 font-terminal text-xs font-bold uppercase tracking-[0.16em] text-[#66c83f] dark:text-[#8dfb56]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8dfb56] opacity-60" />

                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#8dfb56]" />
              </span>

              System online
            </div>

            <p className="mt-7 font-terminal text-sm font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">
              QuizMaster / challenge terminal
            </p>

            <h1 className="mt-5 max-w-3xl text-5xl font-black leading-[0.98] tracking-[-0.05em] text-[var(--text-primary)] sm:text-6xl 2xl:text-7xl">
              Build frontend
              <span className="block">
                knowledge
              </span>

              <span className="mt-3 block font-terminal text-[0.8em] font-bold leading-[1.08] tracking-[-0.045em] text-[#62ce36] dark:text-[#8dfb56]">
                one challenge
                <br />
                at a time
                <span className="terminal-cursor" />
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
              Launch timed developer challenges,
              test real frontend concepts and turn
              every correct answer into measurable
              progress.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <motion.button
                type="button"
                onClick={handleLaunch}
                whileHover={{
                  y: -3,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                className="group relative flex items-center justify-center gap-3 overflow-hidden rounded-xl border border-[#8dfb56]/40 bg-[#8dfb56] px-6 py-4 font-terminal text-sm font-black uppercase tracking-[0.08em] text-[#0a1306] shadow-[0_14px_45px_rgba(141,251,86,0.22)]"
              >
                <motion.span
                  animate={{
                    x: [
                      "-170%",
                      "270%",
                    ],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                  className="pointer-events-none absolute inset-y-0 w-12 rotate-12 bg-white/35 blur-md"
                />

                <FaTerminal className="relative" />

                <span className="relative">
                  Start challenge
                </span>

                <FaArrowRight className="relative transition group-hover:translate-x-1" />
              </motion.button>

              <motion.button
                type="button"
                onClick={onViewDashboard}
                whileHover={{
                  y: -3,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                className="flex items-center justify-center gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--panel-bg)] px-6 py-4 font-terminal text-sm font-black uppercase tracking-[0.08em] text-[var(--text-primary)] backdrop-blur-xl"
              >
                Explore system

                <FaArrowRight />
              </motion.button>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              <FeaturePoint text="No account required" />
              <FeaturePoint text="Auto saved" />
              <FeaturePoint text="Responsive UI" />
            </div>
          </motion.div>

          {/* ==================================================
              COMMAND TERMINAL
          ================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: 38,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            transition={{
              delay: 0.18,
              duration: 0.7,
            }}
            className="relative min-w-0"
          >
            <div className="absolute -inset-8 rounded-[3rem] bg-[#8dfb56]/5 blur-3xl" />

            <div className="terminal-panel relative overflow-hidden rounded-[1.75rem]">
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

                  <div className="flex items-center gap-2 font-terminal text-xs font-black uppercase tracking-[0.16em] text-[#8dfb56]">
                    <FaTerminal />

                    Challenge config
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-[#8dfb56]/15 bg-[#8dfb56]/5 px-3 py-1.5 font-terminal text-[10px] font-black uppercase tracking-[0.14em] text-[#8dfb56]">
                  <span className="h-2 w-2 rounded-full bg-[#8dfb56] shadow-[0_0_12px_#8dfb56]" />

                  System ready
                </div>
              </div>

              {/* Preset tabs */}

              <div className="relative flex gap-2 overflow-x-auto border-b border-white/5 px-5 py-4">
                {challengePresets.map(
                  (
                    preset,
                    index,
                  ) => {
                    const Icon =
                      preset.icon;

                    const active =
                      presetIndex ===
                      index;

                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() =>
                          setPresetIndex(
                            index,
                          )
                        }
                        className={`flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 font-terminal text-xs font-black uppercase tracking-[0.08em] transition ${
                          active
                            ? `${preset.border} ${preset.background} ${preset.accent}`
                            : "border-white/5 bg-white/[0.02] text-slate-500 hover:border-white/10 hover:text-slate-300"
                        }`}
                      >
                        <Icon />

                        {preset.category}
                      </button>
                    );
                  },
                )}
              </div>

              {/* Terminal content */}

              <div className="relative p-5 sm:p-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={
                      activePreset.id
                    }
                    initial={{
                      opacity: 0,
                      y: 12,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: -10,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                  >
                    <TerminalRow
                      label="select_topic"
                      value={
                        activePreset.category
                      }
                      valueClass={
                        activePreset.accent
                      }
                    />

                    <TerminalRow
                      label="difficulty"
                      value={
                        activePreset.difficulty
                      }
                      valueClass="text-[#ffbd59]"
                    />

                    <TerminalRow
                      label="questions"
                      value={`${activePreset.questions} questions`}
                      valueClass="text-[#65d8ff]"
                    />

                    <TerminalRow
                      label="time_per_question"
                      value={`${activePreset.time} sec`}
                      valueClass="text-[#65d8ff]"
                    />

                    <TerminalRow
                      label="shuffle_questions"
                      value="true"
                      valueClass="text-[#8dfb56]"
                    />

                    <TerminalRow
                      label="shuffle_options"
                      value="true"
                      valueClass="text-[#8dfb56]"
                    />

                    <div className="my-5 border-t border-dashed border-[#8dfb56]/20" />

                    <TerminalRow
                      label="reward"
                      value={`+${activePreset.reward} XP`}
                      valueClass="text-2xl text-[#8dfb56]"
                    />

                    <TerminalRow
                      label="status"
                      value="Ready to launch"
                      valueClass="text-[#8dfb56]"
                    />

                    <motion.button
                      type="button"
                      onClick={handleLaunch}
                      whileHover={{
                        scale: 1.01,
                      }}
                      whileTap={{
                        scale: 0.985,
                      }}
                      className="group mt-7 flex w-full items-center justify-between rounded-xl border border-[#8dfb56]/60 bg-[#8dfb56]/5 px-5 py-4 font-terminal text-sm font-black uppercase tracking-[0.08em] text-[#8dfb56] shadow-[inset_0_0_30px_rgba(141,251,86,0.025)] transition hover:bg-[#8dfb56]/10"
                    >
                      <span className="flex items-center gap-3">
                        <span>
                          &gt;_
                        </span>

                        Launch challenge
                      </span>

                      <FaRocket className="text-lg transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </motion.button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ==================================================
            BOTTOM STAT TERMINAL
        ================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 24,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.45,
          }}
          className="mt-5 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--panel-bg)] shadow-[var(--shadow-small)] backdrop-blur-xl"
        >
          <div className="grid grid-cols-2 lg:grid-cols-5">
            {stats.map(
              (stat, index) => {
                const Icon =
                  stat.icon;

                return (
                  <motion.div
                    key={stat.id}
                    whileHover={{
                      backgroundColor:
                        "rgba(141, 251, 86, 0.035)",
                    }}
                    className={`relative p-5 sm:p-6 ${
                      index <
                      stats.length - 1
                        ? "lg:border-r lg:border-[var(--border)]"
                        : ""
                    } ${
                      index < 4
                        ? "border-b border-[var(--border)] lg:border-b-0"
                        : ""
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <Icon
                        className={`mt-1 text-xl ${stat.accent}`}
                      />

                      <div>
                        <p className="font-terminal text-2xl font-black text-[var(--text-primary)]">
                          {stat.value}
                        </p>

                        <p className="mt-2 font-terminal text-xs font-black uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                          {stat.label}
                        </p>

                        <p className="mt-1 text-xs text-[var(--text-muted)]">
                          {stat.helper}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              },
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TerminalRow({
  label,
  value,
  valueClass = "",
}) {
  return (
    <div className="grid gap-1 py-2.5 font-terminal sm:grid-cols-[1fr_auto] sm:items-center sm:gap-5">
      <p className="flex min-w-0 items-center gap-3 text-sm text-slate-400 sm:text-base">
        <span className="shrink-0 text-[#8dfb56]">
          &gt;
        </span>

        <span className="truncate">
          {label}:
        </span>
      </p>

      <p
        className={`pl-7 text-left text-sm font-bold sm:pl-0 sm:text-right sm:text-base ${valueClass}`}
      >
        {value}
      </p>
    </div>
  );
}

function FeaturePoint({
  text,
}) {
  return (
    <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)]">
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#8dfb56] text-[10px] text-[#0b1307]">
        <FaCheck />
      </span>

      {text}
    </div>
  );
}

export default HeroSection;