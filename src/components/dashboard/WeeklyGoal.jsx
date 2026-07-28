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
  FaBullseye,
  FaCheck,
  FaChevronDown,
  FaFire,
  FaTerminal,
  FaTrophy,
} from "react-icons/fa";

import {
  getWeekDateRange,
  getWeeklyGoal,
  getWeeklyGoalProgress,
  saveWeeklyGoal,
  weeklyGoalOptions,
} from "../../utils/weeklyGoalStorage";

function WeeklyGoal({
  history = [],
}) {
  const [goal, setGoal] =
    useState(() =>
      getWeeklyGoal(),
    );

  const [
    selectorOpen,
    setSelectorOpen,
  ] = useState(false);

  useEffect(() => {
    setGoal(
      getWeeklyGoal(),
    );
  }, [history]);

  const progress = useMemo(
    () =>
      getWeeklyGoalProgress(
        history,
        goal.target,
      ),
    [history, goal.target],
  );

  const handleTargetChange = (
    target,
  ) => {
    const updatedGoal =
      saveWeeklyGoal(target);

    setGoal(updatedGoal);
    setSelectorOpen(false);
  };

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
        amount: 0.15,
      }}
      transition={{
        duration: 0.5,
      }}
      className="terminal-panel relative overflow-hidden rounded-2xl"
    >
      <div className="noise-layer" />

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

            weekly_goal.config
          </div>
        </div>

        <div
          className={`flex items-center gap-2 rounded-full border px-3 py-1.5 font-terminal text-[10px] font-black uppercase tracking-[0.1em] ${
            progress.isCompleted
              ? "border-[#38d890]/25 bg-[#38d890]/8 text-[#38d890]"
              : "border-[#ffbd59]/20 bg-[#ffbd59]/7 text-[#ffbd59]"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              progress.isCompleted
                ? "bg-[#38d890] shadow-[0_0_12px_#38d890]"
                : "bg-[#ffbd59] shadow-[0_0_12px_#ffbd59]"
            }`}
          />

          {progress.isCompleted
            ? "Target complete"
            : "Target active"}
        </div>
      </div>

      <div className="relative p-6 sm:p-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-start gap-4">
            <motion.div
              animate={
                progress.isCompleted
                  ? {
                      scale: [
                        1,
                        1.12,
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
                progress.isCompleted
                  ? {
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 1,
                    }
                  : undefined
              }
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border text-xl ${
                progress.isCompleted
                  ? "border-[#38d890]/30 bg-[#38d890]/10 text-[#38d890]"
                  : "border-[#8dfb56]/25 bg-[#8dfb56]/8 text-[#8dfb56]"
              }`}
            >
              {progress.isCompleted ? (
                <FaTrophy />
              ) : (
                <FaBullseye />
              )}
            </motion.div>

            <div>
              <p className="font-terminal text-xs font-black uppercase tracking-[0.15em] text-[#8dfb56]">
                &gt; learning_target
              </p>

              <h3 className="mt-3 text-2xl font-black text-white sm:text-3xl">
                {progress.isCompleted
                  ? "Weekly mission completed"
                  : "Weekly consistency mission"}
              </h3>

              <p className="mt-3 text-sm text-slate-400">
                {getWeekDateRange()}
              </p>
            </div>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setSelectorOpen(
                  (previous) =>
                    !previous,
                )
              }
              className="flex min-w-44 items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 font-terminal text-xs font-black uppercase tracking-[0.08em] text-slate-300 transition hover:border-[#8dfb56]/30 hover:text-[#8dfb56]"
            >
              <span>
                Target: {goal.target}
              </span>

              <motion.span
                animate={{
                  rotate:
                    selectorOpen
                      ? 180
                      : 0,
                }}
              >
                <FaChevronDown />
              </motion.span>
            </button>

            <AnimatePresence>
              {selectorOpen && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: -8,
                    scale: 0.96,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: -8,
                    scale: 0.96,
                  }}
                  className="absolute right-0 top-full z-30 mt-2 w-full overflow-hidden rounded-xl border border-[#8dfb56]/20 bg-[#0d1109] p-1.5 shadow-2xl"
                >
                  {weeklyGoalOptions.map(
                    (option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() =>
                          handleTargetChange(
                            option,
                          )
                        }
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 font-terminal text-xs font-black transition ${
                          goal.target ===
                          option
                            ? "bg-[#8dfb56]/10 text-[#8dfb56]"
                            : "text-slate-400 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <span>
                          {option} quizzes
                        </span>

                        {goal.target ===
                          option && (
                          <FaCheck />
                        )}
                      </button>
                    ),
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <GoalMetric
            command="completed"
            value={progress.completed}
            accent="#8dfb56"
          />

          <GoalMetric
            command="target"
            value={goal.target}
            accent="#65d8ff"
          />

          <GoalMetric
            command="remaining"
            value={progress.remaining}
            accent="#ffbd59"
          />
        </div>

        <div className="mt-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-terminal text-[10px] font-black uppercase tracking-[0.12em] text-slate-500">
                target_progress
              </p>

              <p className="mt-2 text-sm text-slate-400">
                {progress.isCompleted
                  ? "Target successfully completed. Additional attempts still count toward your activity."
                  : `${progress.remaining} quiz${
                      progress.remaining ===
                      1
                        ? ""
                        : "zes"
                    } remaining this week.`}
              </p>
            </div>

            <span className="font-terminal text-lg font-black text-[#8dfb56]">
              {progress.percentage}%
            </span>
          </div>

          <div className="mt-4 h-3 overflow-hidden rounded-sm border border-white/10 bg-black/30">
            <motion.div
              initial={{
                width: 0,
              }}
              whileInView={{
                width: `${progress.percentage}%`,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 1,
                ease: "easeOut",
              }}
              className={`relative h-full ${
                progress.isCompleted
                  ? "bg-[#38d890]"
                  : "bg-[#8dfb56]"
              }`}
            >
              <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)]" />
            </motion.div>
          </div>
        </div>

        <div
          className={`mt-6 flex items-start gap-3 rounded-xl border p-4 ${
            progress.isCompleted
              ? "border-[#38d890]/20 bg-[#38d890]/7 text-[#38d890]"
              : "border-[#ffad55]/20 bg-[#ffad55]/7 text-[#ffad55]"
          }`}
        >
          <motion.div
            animate={{
              scale: [
                1,
                1.15,
                1,
              ],
            }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
            }}
            className="mt-0.5 shrink-0"
          >
            {progress.isCompleted ? (
              <FaCheck />
            ) : (
              <FaFire />
            )}
          </motion.div>

          <p className="font-terminal text-xs font-bold leading-6">
            {progress.isCompleted
              ? "&gt; Mission verified. Your weekly target has been completed."
              : "&gt; Maintain consistent activity to complete this mission."}
          </p>
        </div>
      </div>
    </motion.section>
  );
}

function GoalMetric({
  command,
  value,
  accent,
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.035] p-5">
      <p className="font-terminal text-[9px] font-black uppercase tracking-[0.12em] text-slate-600">
        &gt; {command}
      </p>

      <p
        className="mt-3 font-terminal text-3xl font-black"
        style={{
          color: accent,
        }}
      >
        {value}
      </p>
    </div>
  );
}

export default WeeklyGoal;