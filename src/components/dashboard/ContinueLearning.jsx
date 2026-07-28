import { motion } from "framer-motion";

import {
  FaArrowRight,
  FaClock,
  FaCode,
  FaTerminal,
} from "react-icons/fa";

function ContinueLearning({
  history = [],
  quizzes = [],
  onContinue,
}) {
  const latestAttempt =
    history[0] || null;

  const recommendedQuiz =
    latestAttempt
      ? quizzes.find(
          (quiz) =>
            quiz.category ===
            latestAttempt.category,
        ) || quizzes[0]
      : quizzes[0];

  if (!recommendedQuiz) {
    return null;
  }

  const lastPercentage =
    Number(
      latestAttempt?.percentage,
    ) || 0;

  const questionCount =
    recommendedQuiz.questions
      ?.length || 0;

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
      className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--panel-bg)] p-6 shadow-[var(--shadow-small)] backdrop-blur-xl"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-[#65d8ff]/7 blur-3xl" />

      <div className="relative">
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#65d8ff]/25 bg-[#65d8ff]/8 text-[#168fbd] dark:text-[#65d8ff]">
              <FaTerminal />
            </div>

            <div>
              <p className="font-terminal text-[10px] font-black uppercase tracking-[0.14em] text-[var(--text-muted)]">
                recommendation.engine
              </p>

              <p className="mt-1 text-sm font-black">
                Continue learning
              </p>
            </div>
          </div>

          <span className="rounded-lg border border-[#65d8ff]/20 bg-[#65d8ff]/8 px-3 py-1.5 font-terminal text-[9px] font-black uppercase tracking-[0.08em] text-[#168fbd] dark:text-[#65d8ff]">
            Recommended
          </span>
        </div>

        <p className="mt-6 font-terminal text-xs font-black uppercase tracking-[0.15em] text-[#4fb728] dark:text-[#8dfb56]">
          &gt; selected_module
        </p>

        <h3 className="mt-3 text-3xl font-black">
          {recommendedQuiz.category}
        </h3>

        <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
          {latestAttempt
            ? `Your previous result was ${lastPercentage}%. Launch the module again and try to improve your accuracy.`
            : "Start this recommended module to begin recording your learning progress."}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <InfoBlock
            icon={FaClock}
            label="Questions"
            value={questionCount}
          />

          <InfoBlock
            icon={FaCode}
            label="Mode"
            value="Custom"
          />
        </div>

        {latestAttempt && (
          <div className="mt-5">
            <div className="flex items-center justify-between font-terminal text-[10px] font-black uppercase tracking-[0.1em]">
              <span className="text-[var(--text-muted)]">
                Previous accuracy
              </span>

              <span className="text-[#4fb728] dark:text-[#8dfb56]">
                {lastPercentage}%
              </span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-sm bg-[var(--panel-muted)]">
              <motion.div
                initial={{
                  width: 0,
                }}
                whileInView={{
                  width: `${lastPercentage}%`,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.8,
                }}
                className="h-full bg-[#8dfb56]"
              />
            </div>
          </div>
        )}

        <motion.button
          type="button"
          onClick={() =>
            onContinue(
              recommendedQuiz,
            )
          }
          whileHover={{
            y: -2,
          }}
          whileTap={{
            scale: 0.98,
          }}
          className="group mt-7 flex w-full items-center justify-between rounded-xl border border-[#65d8ff]/30 bg-[#65d8ff]/7 px-5 py-4 font-terminal text-sm font-black uppercase tracking-[0.08em] text-[#168fbd] dark:text-[#65d8ff]"
        >
          <span>
            &gt; launch_module
          </span>

          <FaArrowRight className="transition group-hover:translate-x-1" />
        </motion.button>
      </div>
    </motion.section>
  );
}

function InfoBlock({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--panel-muted)] p-4">
      <Icon className="text-[#168fbd] dark:text-[#65d8ff]" />

      <p className="mt-3 font-terminal text-lg font-black">
        {value}
      </p>

      <p className="mt-1 font-terminal text-[9px] font-black uppercase tracking-[0.1em] text-[var(--text-muted)]">
        {label}
      </p>
    </div>
  );
}

export default ContinueLearning;