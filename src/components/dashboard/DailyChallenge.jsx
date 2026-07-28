import { motion } from "framer-motion";

import {
  FaArrowRight,
  FaBolt,
  FaCalendarCheck,
  FaCheck,
  FaClock,
  FaLock,
  FaTerminal,
} from "react-icons/fa";

function DailyChallenge({
  completed = false,
  challengeData = null,
  onStart,
}) {
  const score =
    Number(
      challengeData?.score,
    ) || 0;

  const totalQuestions =
    Number(
      challengeData?.totalQuestions,
    ) || 5;

  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      className="terminal-panel relative overflow-hidden rounded-2xl"
    >
      <div className="noise-layer" />

      <div className="flex items-center justify-between border-b border-[#8dfb56]/15 px-5 py-4">
        <div className="flex items-center gap-3">
          <FaTerminal className="text-[#8dfb56]" />

          <p className="font-terminal text-xs font-black uppercase tracking-[0.14em] text-[#8dfb56]">
            daily_challenge.sh
          </p>
        </div>

        <span
          className={`h-2.5 w-2.5 rounded-full ${
            completed
              ? "bg-[#38d890] shadow-[0_0_12px_#38d890]"
              : "bg-[#ffbd45] shadow-[0_0_12px_#ffbd45]"
          }`}
        />
      </div>

      <div className="relative p-6">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p
              className={`font-terminal text-xs font-black uppercase tracking-[0.14em] ${
                completed
                  ? "text-[#38d890]"
                  : "text-[#ffbd59]"
              }`}
            >
              {completed
                ? "&gt; status: completed"
                : "&gt; status: available"}
            </p>

            <h3 className="mt-3 text-2xl font-black text-white">
              {completed
                ? "Daily mission complete"
                : "Daily developer mission"}
            </h3>
          </div>

          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
              completed
                ? "border-[#38d890]/25 bg-[#38d890]/10 text-[#38d890]"
                : "border-[#ffbd59]/25 bg-[#ffbd59]/10 text-[#ffbd59]"
            }`}
          >
            {completed ? (
              <FaCheck />
            ) : (
              <FaCalendarCheck />
            )}
          </div>
        </div>

        <p className="mt-4 text-sm leading-7 text-slate-400">
          {completed
            ? `You completed today's mission with a score of ${score}/${totalQuestions}. A new challenge will become available tomorrow.`
            : "Solve five randomized frontend questions before the timer expires and claim your daily bonus reward."}
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <ChallengeMetric
            icon={FaClock}
            label="Timer"
            value="15 sec"
          />

          <ChallengeMetric
            icon={FaBolt}
            label="Reward"
            value="+75 XP"
          />

          <ChallengeMetric
            icon={
              completed
                ? FaCheck
                : FaLock
            }
            label="Access"
            value={
              completed
                ? "Claimed"
                : "Once/day"
            }
          />
        </div>

        <motion.button
          type="button"
          onClick={onStart}
          disabled={completed}
          whileHover={
            completed
              ? undefined
              : {
                  y: -2,
                }
          }
          whileTap={
            completed
              ? undefined
              : {
                  scale: 0.98,
                }
          }
          className={`mt-7 flex w-full items-center justify-between rounded-xl border px-5 py-4 font-terminal text-sm font-black uppercase tracking-[0.08em] ${
            completed
              ? "cursor-not-allowed border-[#38d890]/20 bg-[#38d890]/5 text-[#38d890]/60"
              : "border-[#8dfb56]/50 bg-[#8dfb56]/7 text-[#8dfb56] transition hover:bg-[#8dfb56]/12"
          }`}
        >
          <span>
            {completed
              ? "&gt; mission_complete"
              : "&gt; launch_daily_mission"}
          </span>

          {completed ? (
            <FaCheck />
          ) : (
            <FaArrowRight />
          )}
        </motion.button>
      </div>
    </motion.section>
  );
}

function ChallengeMetric({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
      <Icon className="text-[#8dfb56]" />

      <p className="mt-3 font-terminal text-sm font-black text-white">
        {value}
      </p>

      <p className="mt-1 font-terminal text-[9px] font-black uppercase tracking-[0.1em] text-slate-500">
        {label}
      </p>
    </div>
  );
}

export default DailyChallenge;