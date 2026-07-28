import {
  useEffect,
} from "react";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  FaBolt,
  FaChevronUp,
  FaCrown,
  FaFire,
  FaShieldAlt,
  FaStar,
  FaTerminal,
  FaTimes,
  FaTrophy,
} from "react-icons/fa";

const XP_PER_LEVEL = 100;

function LevelUpOverlay({
  open,
  level = 1,
  totalXp = 0,
  onClose,
}) {
  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const handleKeyDown = (
      event,
    ) => {
      if (
        event.key ===
        "Escape"
      ) {
        onClose();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    document.body.style.overflow =
      "hidden";

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );

      document.body.style.overflow =
        "";
    };
  }, [onClose, open]);

  const safeLevel =
    Math.max(
      1,
      Number(level) || 1,
    );

  const safeXp =
    Math.max(
      0,
      Number(totalXp) || 0,
    );

  const currentLevelXp =
    safeXp %
    XP_PER_LEVEL;

  const rank =
    getPlayerRank(
      safeLevel,
    );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          onClick={onClose}
          className="fixed inset-0 z-[160] flex items-center justify-center overflow-hidden bg-black/85 px-5 py-8 backdrop-blur-xl"
        >
          {/* Background particles */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(141,251,86,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(141,251,86,0.035)_1px,transparent_1px)] bg-[size:42px_42px]" />

            <motion.div
              animate={{
                scale: [
                  1,
                  1.2,
                  1,
                ],
                opacity: [
                  0.18,
                  0.4,
                  0.18,
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8dfb56]/15 blur-[150px]"
            />

            {Array.from({
              length: 18,
            }).map(
              (_, index) => (
                <motion.span
                  key={index}
                  initial={{
                    opacity: 0,
                    scale: 0,
                    x: 0,
                    y: 0,
                  }}
                  animate={{
                    opacity: [
                      0,
                      1,
                      0,
                    ],
                    scale: [
                      0,
                      1,
                      0.5,
                    ],
                    x:
                      Math.cos(
                        (index /
                          18) *
                          Math.PI *
                          2,
                      ) *
                      (150 +
                        (index %
                          4) *
                          35),
                    y:
                      Math.sin(
                        (index /
                          18) *
                          Math.PI *
                          2,
                      ) *
                      (150 +
                        (index %
                          4) *
                          35),
                  }}
                  transition={{
                    duration:
                      1.5 +
                      (index % 4) *
                        0.25,
                    repeat: Infinity,
                    repeatDelay: 0.5,
                    delay:
                      index * 0.06,
                  }}
                  className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-[#8dfb56] shadow-[0_0_12px_#8dfb56]"
                />
              ),
            )}
          </div>

          <motion.div
            initial={{
              opacity: 0,
              y: 45,
              scale: 0.82,
              rotateX: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              rotateX: 0,
            }}
            exit={{
              opacity: 0,
              y: 30,
              scale: 0.9,
            }}
            transition={{
              type: "spring",
              stiffness: 170,
              damping: 19,
            }}
            onClick={(event) =>
              event.stopPropagation()
            }
            className="terminal-panel relative w-full max-w-xl overflow-hidden rounded-2xl"
          >
            <div className="noise-layer" />
            <div className="scan-line" />

            {/* Header */}
            <div className="relative flex items-center justify-between border-b border-[#8dfb56]/15 px-5 py-4">
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#ff675f]" />
                  <span className="h-3 w-3 rounded-full bg-[#ffbd45]" />
                  <span className="h-3 w-3 rounded-full bg-[#38d890]" />
                </div>

                <span className="hidden h-5 w-px bg-white/10 sm:block" />

                <p className="flex items-center gap-2 font-terminal text-xs font-black uppercase tracking-[0.14em] text-[#8dfb56]">
                  <FaTerminal />

                  level_upgrade.exe
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close level-up notification"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition hover:border-[#ff675f]/30 hover:text-[#ff817a]"
              >
                <FaTimes />
              </button>
            </div>

            <div className="relative p-6 text-center sm:p-9">
              {/* Animated level icon */}
              <motion.div
                initial={{
                  scale: 0,
                  rotate: -180,
                }}
                animate={{
                  scale: 1,
                  rotate: 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 14,
                  delay: 0.15,
                }}
                className="relative mx-auto h-32 w-32"
              >
                <motion.div
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 rounded-full border border-dashed border-[#8dfb56]/45"
                />

                <motion.div
                  animate={{
                    scale: [
                      1,
                      1.12,
                      1,
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                  className="absolute inset-4 rounded-full bg-[#8dfb56]/15 blur-xl"
                />

                <div className="absolute inset-4 flex items-center justify-center rounded-full border-4 border-[#8dfb56]/45 bg-[#0d1109] shadow-[0_0_45px_rgba(141,251,86,0.2)]">
                  <FaChevronUp className="text-4xl text-[#8dfb56]" />
                </div>

                <motion.div
                  animate={{
                    y: [
                      0,
                      -6,
                      0,
                    ],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                  }}
                  className="absolute -right-2 top-0 flex h-10 w-10 items-center justify-center rounded-xl border border-[#ffbd59]/30 bg-[#ffbd59] text-[#211506] shadow-lg"
                >
                  <FaStar />
                </motion.div>
              </motion.div>

              <motion.p
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.3,
                }}
                className="mt-7 font-terminal text-xs font-black uppercase tracking-[0.2em] text-[#8dfb56]"
              >
                &gt; upgrade_successful
              </motion.p>

              <motion.h2
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.4,
                }}
                className="mt-3 text-4xl font-black text-white sm:text-5xl"
              >
                Level {safeLevel}
              </motion.h2>

              <motion.p
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  delay: 0.5,
                }}
                className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-400"
              >
                Your player profile has been
                upgraded. Continue completing
                challenges to unlock higher ranks
                and additional achievements.
              </motion.p>

              {/* Rank */}
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.9,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  delay: 0.55,
                }}
                className="mt-6 inline-flex items-center gap-3 rounded-xl border px-5 py-3"
                style={{
                  color:
                    rank.accent,
                  borderColor: `${rank.accent}35`,
                  backgroundColor: `${rank.accent}10`,
                }}
              >
                <rank.icon />

                <div className="text-left">
                  <p className="font-terminal text-[9px] font-black uppercase tracking-[0.12em] opacity-60">
                    Current rank
                  </p>

                  <p className="mt-1 font-terminal text-sm font-black">
                    {rank.title}
                  </p>
                </div>
              </motion.div>

              {/* Stats */}
              <div className="mt-7 grid grid-cols-3 gap-3">
                <LevelMetric
                  icon={FaBolt}
                  label="Total XP"
                  value={safeXp}
                  accent="#8dfb56"
                />

                <LevelMetric
                  icon={FaShieldAlt}
                  label="Level"
                  value={safeLevel}
                  accent="#65d8ff"
                />

                <LevelMetric
                  icon={FaFire}
                  label="Level XP"
                  value={`${currentLevelXp}/${XP_PER_LEVEL}`}
                  accent="#ffad55"
                />
              </div>

              {/* Progress */}
              <div className="mt-7 rounded-xl border border-white/10 bg-white/[0.025] p-5 text-left">
                <div className="flex items-center justify-between font-terminal text-[9px] font-black uppercase tracking-[0.1em]">
                  <span className="text-slate-600">
                    next_level_progress
                  </span>

                  <span className="text-[#8dfb56]">
                    {currentLevelXp}%
                  </span>
                </div>

                <div className="mt-3 h-2.5 overflow-hidden rounded-sm bg-white/5">
                  <motion.div
                    initial={{
                      width: 0,
                    }}
                    animate={{
                      width: `${currentLevelXp}%`,
                    }}
                    transition={{
                      delay: 0.65,
                      duration: 1,
                    }}
                    className="relative h-full bg-[#8dfb56]"
                  >
                    <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)]" />
                  </motion.div>
                </div>

                <p className="mt-3 font-terminal text-[9px] font-bold text-slate-600">
                  {XP_PER_LEVEL -
                    currentLevelXp}{" "}
                  XP required for Level{" "}
                  {safeLevel + 1}
                </p>
              </div>

              <motion.button
                type="button"
                onClick={onClose}
                whileHover={{
                  y: -3,
                  scale: 1.01,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl border border-[#8dfb56]/45 bg-[#8dfb56] px-6 py-4 font-terminal text-xs font-black uppercase tracking-[0.1em] text-[#091206] shadow-[0_14px_45px_rgba(141,251,86,0.2)]"
              >
                <FaTrophy />

                Continue learning
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function LevelMetric({
  icon: Icon,
  label,
  value,
  accent,
}) {
  return (
    <motion.div
      whileHover={{
        y: -4,
      }}
      className="rounded-xl border border-white/10 bg-white/[0.025] p-4 text-center"
    >
      <Icon
        className="mx-auto"
        style={{
          color: accent,
        }}
      />

      <p className="mt-3 font-terminal text-lg font-black text-white">
        {value}
      </p>

      <p className="mt-1 font-terminal text-[8px] font-black uppercase tracking-[0.09em] text-slate-600">
        {label}
      </p>
    </motion.div>
  );
}

function getPlayerRank(level) {
  if (level >= 15) {
    return {
      title: "Legend",
      icon: FaCrown,
      accent: "#ffbd59",
    };
  }

  if (level >= 10) {
    return {
      title: "Master",
      icon: FaTrophy,
      accent: "#ff817a",
    };
  }

  if (level >= 5) {
    return {
      title: "Explorer",
      icon: FaShieldAlt,
      accent: "#65d8ff",
    };
  }

  return {
    title: "Beginner",
    icon: FaStar,
    accent: "#38d890",
  };
}

export default LevelUpOverlay;