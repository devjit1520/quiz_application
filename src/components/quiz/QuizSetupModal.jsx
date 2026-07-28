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
  FaBolt,
  FaCheck,
  FaClock,
  FaCode,
  FaCog,
  FaFire,
  FaLayerGroup,
  FaPlay,
  FaRandom,
  FaSlidersH,
  FaTerminal,
  FaTimes,
  FaTrophy,
} from "react-icons/fa";

const difficultyOptions = [
  {
    value: "Mixed",
    label: "Mixed",
    description:
      "Questions from all difficulty levels.",
    icon: FaLayerGroup,
    accent: "#c8a5ff",
  },
  {
    value: "Easy",
    label: "Easy",
    description:
      "Ideal for warming up and reviewing basics.",
    icon: FaBolt,
    accent: "#8dfb56",
  },
  {
    value: "Medium",
    label: "Medium",
    description:
      "Balanced questions for regular practice.",
    icon: FaFire,
    accent: "#ffbd59",
  },
  {
    value: "Hard",
    label: "Hard",
    description:
      "Advanced questions for experienced learners.",
    icon: FaTrophy,
    accent: "#ff817a",
  },
];

const timerOptions = [
  10,
  15,
  20,
  30,
  45,
  60,
];

function QuizSetupModal({
  quiz,
  open,
  onClose,
  onStart,
}) {
  const [difficulty, setDifficulty] =
    useState("Mixed");

  const [
    questionCount,
    setQuestionCount,
  ] = useState(5);

  const [
    timePerQuestion,
    setTimePerQuestion,
  ] = useState(15);

  const [
    shuffleQuestions,
    setShuffleQuestions,
  ] = useState(true);

  const [
    shuffleOptions,
    setShuffleOptions,
  ] = useState(true);

  const availableQuestions =
    quiz?.questions || [];

  const maximumQuestions =
    availableQuestions.length;

  const difficultyCounts =
    useMemo(() => {
      return {
        Easy:
          availableQuestions.filter(
            (question) =>
              question.difficulty ===
              "Easy",
          ).length,

        Medium:
          availableQuestions.filter(
            (question) =>
              question.difficulty ===
              "Medium",
          ).length,

        Hard:
          availableQuestions.filter(
            (question) =>
              question.difficulty ===
              "Hard",
          ).length,
      };
    }, [availableQuestions]);

  const filteredQuestionCount =
    difficulty === "Mixed"
      ? maximumQuestions
      : difficultyCounts[
          difficulty
        ] || 0;

  const maximumSelectable =
    Math.max(
      filteredQuestionCount,
      1,
    );

  const questionCountOptions =
    useMemo(() => {
      const baseOptions = [
        5,
        10,
        15,
        20,
      ].filter(
        (value) =>
          value <
          maximumSelectable,
      );

      return Array.from(
        new Set([
          ...baseOptions,
          maximumSelectable,
        ]),
      ).sort(
        (first, second) =>
          first - second,
      );
    }, [maximumSelectable]);

  useEffect(() => {
    if (!open) {
      return;
    }

    setDifficulty("Mixed");

    setQuestionCount(
      Math.min(
        5,
        Math.max(
          maximumQuestions,
          1,
        ),
      ),
    );

    setTimePerQuestion(15);
    setShuffleQuestions(true);
    setShuffleOptions(true);
  }, [
    maximumQuestions,
    open,
    quiz?.category,
  ]);

  useEffect(() => {
    setQuestionCount(
      (currentValue) =>
        Math.min(
          Math.max(
            currentValue,
            1,
          ),
          maximumSelectable,
        ),
    );
  }, [maximumSelectable]);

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

  const estimatedMinutes =
    Math.max(
      1,
      Math.ceil(
        (questionCount *
          timePerQuestion) /
          60,
      ),
    );

  const handleStart = () => {
    if (
      !quiz ||
      filteredQuestionCount ===
        0
    ) {
      return;
    }

    if (
      typeof onStart ===
      "function"
    ) {
      onStart({
        quiz,

        settings: {
          difficulty,
          questionCount:
            Math.min(
              questionCount,
              filteredQuestionCount,
            ),
          timePerQuestion,
          shuffleQuestions,
          shuffleOptions,
        },
      });
    }
  };

  return (
    <AnimatePresence>
      {open && quiz && (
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
          className="fixed inset-0 z-[130] flex items-center justify-center overflow-y-auto bg-black/80 px-4 py-8 backdrop-blur-lg sm:px-6"
        >
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
              scale: 0.94,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 24,
              scale: 0.96,
            }}
            transition={{
              type: "spring",
              stiffness: 180,
              damping: 22,
            }}
            onClick={(event) =>
              event.stopPropagation()
            }
            className="terminal-panel relative my-auto w-full max-w-4xl overflow-hidden rounded-2xl"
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

                <div className="flex items-center gap-2 font-terminal text-xs font-black uppercase tracking-[0.14em] text-[#8dfb56]">
                  <FaTerminal />

                  quiz_configurator.exe
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close quiz setup"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition hover:border-[#ff675f]/30 hover:text-[#ff817a]"
              >
                <FaTimes />
              </button>
            </div>

            <div className="relative p-5 sm:p-7">
              {/* Intro */}
              <div className="flex flex-col gap-5 border-b border-white/10 pb-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#8dfb56]/25 bg-[#8dfb56]/8 text-xl text-[#8dfb56]">
                    <FaCode />
                  </div>

                  <div>
                    <p className="font-terminal text-xs font-black uppercase tracking-[0.14em] text-[#8dfb56]">
                      &gt; selected_module
                    </p>

                    <h2 className="mt-2 text-3xl font-black text-white">
                      {quiz.category}
                    </h2>

                    <p className="mt-2 max-w-xl text-sm leading-7 text-slate-400">
                      Configure the challenge
                      parameters before launching
                      your quiz session.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3">
                  <p className="font-terminal text-[9px] font-black uppercase tracking-[0.1em] text-slate-600">
                    questions_available
                  </p>

                  <p className="mt-2 font-terminal text-2xl font-black text-[#65d8ff]">
                    {
                      maximumQuestions
                    }
                  </p>
                </div>
              </div>

              {/* Difficulty */}
              <SetupSection
                icon={FaSlidersH}
                command="difficulty_mode"
                title="Select difficulty"
              >
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {difficultyOptions.map(
                    (option) => {
                      const Icon =
                        option.icon;

                      const selected =
                        difficulty ===
                        option.value;

                      const available =
                        option.value ===
                          "Mixed" ||
                        difficultyCounts[
                          option.value
                        ] > 0;

                      return (
                        <motion.button
                          key={
                            option.value
                          }
                          type="button"
                          disabled={
                            !available
                          }
                          onClick={() =>
                            setDifficulty(
                              option.value,
                            )
                          }
                          whileHover={
                            available
                              ? {
                                  y: -3,
                                }
                              : undefined
                          }
                          whileTap={
                            available
                              ? {
                                  scale: 0.98,
                                }
                              : undefined
                          }
                          className={`relative rounded-xl border p-4 text-left transition ${
                            selected
                              ? "border-[#8dfb56]/45 bg-[#8dfb56]/8"
                              : "border-white/10 bg-white/[0.025] hover:border-white/20"
                          } ${
                            available
                              ? ""
                              : "cursor-not-allowed opacity-30"
                          }`}
                        >
                          {selected && (
                            <div className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-md bg-[#8dfb56] text-[10px] text-[#091206]">
                              <FaCheck />
                            </div>
                          )}

                          <Icon
                            style={{
                              color:
                                option.accent,
                            }}
                          />

                          <p className="mt-4 font-terminal text-sm font-black text-white">
                            {
                              option.label
                            }
                          </p>

                          <p className="mt-2 text-xs leading-5 text-slate-500">
                            {
                              option.description
                            }
                          </p>

                          <p
                            className="mt-3 font-terminal text-[9px] font-black uppercase tracking-[0.1em]"
                            style={{
                              color:
                                option.accent,
                            }}
                          >
                            {option.value ===
                            "Mixed"
                              ? maximumQuestions
                              : difficultyCounts[
                                  option
                                    .value
                                ]}{" "}
                            available
                          </p>
                        </motion.button>
                      );
                    },
                  )}
                </div>
              </SetupSection>

              {/* Question count and timer */}
              <div className="grid gap-6 lg:grid-cols-2">
                <SetupSection
                  icon={FaLayerGroup}
                  command="question_limit"
                  title="Question count"
                >
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                    {questionCountOptions.map(
                      (value) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() =>
                            setQuestionCount(
                              value,
                            )
                          }
                          className={`rounded-xl border px-3 py-4 font-terminal text-sm font-black transition ${
                            questionCount ===
                            value
                              ? "border-[#65d8ff]/40 bg-[#65d8ff]/10 text-[#65d8ff]"
                              : "border-white/10 bg-white/[0.025] text-slate-400 hover:border-[#65d8ff]/20 hover:text-[#65d8ff]"
                          }`}
                        >
                          {value}
                        </button>
                      ),
                    )}
                  </div>
                </SetupSection>

                <SetupSection
                  icon={FaClock}
                  command="timer_limit"
                  title="Time per question"
                >
                  <div className="grid grid-cols-3 gap-3">
                    {timerOptions.map(
                      (value) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() =>
                            setTimePerQuestion(
                              value,
                            )
                          }
                          className={`rounded-xl border px-3 py-4 font-terminal text-sm font-black transition ${
                            timePerQuestion ===
                            value
                              ? "border-[#ffbd59]/40 bg-[#ffbd59]/10 text-[#ffbd59]"
                              : "border-white/10 bg-white/[0.025] text-slate-400 hover:border-[#ffbd59]/20 hover:text-[#ffbd59]"
                          }`}
                        >
                          {value}s
                        </button>
                      ),
                    )}
                  </div>
                </SetupSection>
              </div>

              {/* Randomization */}
              <SetupSection
                icon={FaRandom}
                command="randomization"
                title="Shuffle configuration"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <ToggleSetting
                    icon={FaRandom}
                    label="Shuffle questions"
                    description="Randomize the order of questions for every attempt."
                    enabled={
                      shuffleQuestions
                    }
                    onToggle={() =>
                      setShuffleQuestions(
                        (previous) =>
                          !previous,
                      )
                    }
                  />

                  <ToggleSetting
                    icon={FaCog}
                    label="Shuffle answer options"
                    description="Randomize the answer choices inside each question."
                    enabled={
                      shuffleOptions
                    }
                    onToggle={() =>
                      setShuffleOptions(
                        (previous) =>
                          !previous,
                      )
                    }
                  />
                </div>
              </SetupSection>

              {/* Summary */}
              <div className="mt-7 rounded-xl border border-[#8dfb56]/20 bg-[#8dfb56]/5 p-5">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="font-terminal text-[10px] font-black uppercase tracking-[0.14em] text-[#8dfb56]">
                      &gt; session_summary
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3">
                      <SummaryChip
                        label="Difficulty"
                        value={
                          difficulty
                        }
                      />

                      <SummaryChip
                        label="Questions"
                        value={
                          questionCount
                        }
                      />

                      <SummaryChip
                        label="Timer"
                        value={`${timePerQuestion}s`}
                      />

                      <SummaryChip
                        label="Estimated"
                        value={`${estimatedMinutes} min`}
                      />
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    disabled={
                      filteredQuestionCount ===
                      0
                    }
                    onClick={
                      handleStart
                    }
                    whileHover={{
                      y: -3,
                      scale: 1.01,
                    }}
                    whileTap={{
                      scale: 0.98,
                    }}
                    className="group flex min-w-56 items-center justify-center gap-3 rounded-xl border border-[#8dfb56]/45 bg-[#8dfb56] px-6 py-4 font-terminal text-sm font-black uppercase tracking-[0.08em] text-[#091206] shadow-[0_12px_40px_rgba(141,251,86,0.2)] disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <FaPlay />

                    Launch quiz

                    <FaBolt className="transition group-hover:rotate-12" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SetupSection({
  icon: Icon,
  command,
  title,
  children,
}) {
  return (
    <section className="mt-7">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.035] text-[#8dfb56]">
          <Icon />
        </div>

        <div>
          <p className="font-terminal text-[9px] font-black uppercase tracking-[0.12em] text-slate-600">
            &gt; {command}
          </p>

          <h3 className="mt-1 text-base font-black text-white">
            {title}
          </h3>
        </div>
      </div>

      {children}
    </section>
  );
}

function ToggleSetting({
  icon: Icon,
  label,
  description,
  enabled,
  onToggle,
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`flex items-center justify-between gap-4 rounded-xl border p-4 text-left transition ${
        enabled
          ? "border-[#8dfb56]/30 bg-[#8dfb56]/7"
          : "border-white/10 bg-white/[0.025]"
      }`}
    >
      <div className="flex items-start gap-3">
        <Icon
          className={
            enabled
              ? "mt-1 text-[#8dfb56]"
              : "mt-1 text-slate-600"
          }
        />

        <div>
          <p
            className={`font-terminal text-xs font-black ${
              enabled
                ? "text-white"
                : "text-slate-400"
            }`}
          >
            {label}
          </p>

          <p className="mt-2 text-xs leading-5 text-slate-600">
            {description}
          </p>
        </div>
      </div>

      <div
        className={`relative h-7 w-12 shrink-0 rounded-full border transition ${
          enabled
            ? "border-[#8dfb56]/40 bg-[#8dfb56]/20"
            : "border-white/10 bg-white/5"
        }`}
      >
        <motion.span
          animate={{
            x: enabled ? 22 : 3,
          }}
          transition={{
            type: "spring",
            stiffness: 450,
            damping: 28,
          }}
          className={`absolute top-1 h-5 w-5 rounded-full ${
            enabled
              ? "bg-[#8dfb56]"
              : "bg-slate-600"
          }`}
        />
      </div>
    </button>
  );
}

function SummaryChip({
  label,
  value,
}) {
  return (
    <div className="rounded-lg border border-[#8dfb56]/15 bg-black/20 px-3 py-2">
      <p className="font-terminal text-[8px] font-black uppercase tracking-[0.1em] text-slate-600">
        {label}
      </p>

      <p className="mt-1 font-terminal text-xs font-black text-[#8dfb56]">
        {value}
      </p>
    </div>
  );
}

export default QuizSetupModal;