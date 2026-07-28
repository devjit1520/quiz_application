import { useEffect, useMemo, useState } from "react";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  FaBolt,
  FaClock,
  FaPlay,
  FaQuestionCircle,
  FaRandom,
  FaTimes,
} from "react-icons/fa";

import {
  defaultQuizSettings,
  getQuizSettings,
  saveQuizSettings,
} from "../../utils/quizSettings";

const difficultyOptions = [
  {
    value: "Mixed",
    label: "Mixed",
    description:
      "Questions from all difficulty levels.",
  },
  {
    value: "Easy",
    label: "Easy",
    description:
      "Best for beginners and quick practice.",
  },
  {
    value: "Medium",
    label: "Medium",
    description:
      "A balanced challenge for regular practice.",
  },
  {
    value: "Hard",
    label: "Hard",
    description:
      "Advanced concepts and difficult questions.",
  },
];

function QuizSetupModal({
  quiz,
  open,
  onClose,
  onStart,
}) {
  const [settings, setSettings] =
    useState(defaultQuizSettings);

  const filteredQuestions = useMemo(() => {
    if (!quiz?.questions) {
      return [];
    }

    if (
      settings.difficulty === "Mixed"
    ) {
      return quiz.questions;
    }

    return quiz.questions.filter(
      (question) =>
        question.difficulty ===
        settings.difficulty,
    );
  }, [
    quiz,
    settings.difficulty,
  ]);

  const maximumQuestions =
    filteredQuestions.length || 1;

  const questionOptions = useMemo(
    () =>
      getQuestionOptions(
        maximumQuestions,
      ),
    [maximumQuestions],
  );

  useEffect(() => {
    if (!open || !quiz) {
      return;
    }

    const savedSettings =
      getQuizSettings();

    const selectedDifficulty =
      savedSettings.difficulty ||
      "Mixed";

    const availableQuestions =
      selectedDifficulty === "Mixed"
        ? quiz.questions
        : quiz.questions.filter(
            (question) =>
              question.difficulty ===
              selectedDifficulty,
          );

    setSettings({
      ...savedSettings,

      difficulty:
        selectedDifficulty,

      questionCount: Math.min(
        savedSettings.questionCount,
        availableQuestions.length || 1,
      ),
    });
  }, [open, quiz]);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const handleEscape = (
      event,
    ) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener(
      "keydown",
      handleEscape,
    );

    document.body.style.overflow =
      "hidden";

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape,
      );

      document.body.style.overflow =
        "";
    };
  }, [open, onClose]);

  useEffect(() => {
    if (
      settings.questionCount >
      maximumQuestions
    ) {
      setSettings((previous) => ({
        ...previous,

        questionCount:
          maximumQuestions,
      }));
    }
  }, [
    maximumQuestions,
    settings.questionCount,
  ]);

  const handleSettingChange = (
    name,
    value,
  ) => {
    setSettings((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleDifficultyChange = (
    difficulty,
  ) => {
    const availableQuestions =
      difficulty === "Mixed"
        ? quiz.questions
        : quiz.questions.filter(
            (question) =>
              question.difficulty ===
              difficulty,
          );

    setSettings((previous) => ({
      ...previous,

      difficulty,

      questionCount: Math.min(
        previous.questionCount,
        availableQuestions.length || 1,
      ),
    }));
  };

  const handleStartQuiz = () => {
    if (!quiz) {
      return;
    }

    const finalSettings = {
      ...settings,

      questionCount: Math.min(
        Number(
          settings.questionCount,
        ),
        maximumQuestions,
      ),

      timePerQuestion: Number(
        settings.timePerQuestion,
      ),
    };

    saveQuizSettings(finalSettings);

    onStart({
      quiz,
      settings: finalSettings,
    });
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
          onMouseDown={onClose}
          className="
            fixed
            inset-0
            z-[100]
            flex
            items-center
            justify-center
            bg-slate-950/75
            px-4
            py-8
            backdrop-blur-md
          "
        >
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.92,
              y: 25,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.92,
              y: 25,
            }}
            transition={{
              duration: 0.25,
            }}
            onMouseDown={(
              event,
            ) =>
              event.stopPropagation()
            }
            className="
              max-h-[90vh]
              w-full
              max-w-2xl
              overflow-y-auto
              rounded-[2rem]
              border
              border-slate-200
              bg-white
              p-6
              text-slate-900
              shadow-2xl
              dark:border-white/10
              dark:bg-slate-900
              dark:text-white
              sm:p-8
            "
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-5">
              <div>
                <p
                  className="
                    text-xs
                    font-bold
                    uppercase
                    tracking-[0.2em]
                    text-cyan-600
                    dark:text-cyan-400
                  "
                >
                  Configure your challenge
                </p>

                <h2 className="mt-2 text-3xl font-black">
                  {quiz.category} Quiz
                </h2>

                <p
                  className="
                    mt-2
                    text-sm
                    leading-6
                    text-slate-500
                    dark:text-slate-400
                  "
                >
                  Choose difficulty, question
                  count, timer and randomization
                  settings.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close quiz setup"
                className="
                  flex
                  h-11
                  w-11
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-100
                  text-slate-600
                  transition
                  hover:bg-slate-200
                  dark:border-white/10
                  dark:bg-white/5
                  dark:text-slate-300
                  dark:hover:bg-white/10
                "
              >
                <FaTimes />
              </button>
            </div>

            {/* Difficulty */}
            <SettingSection
              icon={FaBolt}
              title="Difficulty level"
              description="Select the level of questions you want to answer."
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {difficultyOptions.map(
                  (option) => (
                    <DifficultyButton
                      key={option.value}
                      option={option}
                      active={
                        settings.difficulty ===
                        option.value
                      }
                      onClick={() =>
                        handleDifficultyChange(
                          option.value,
                        )
                      }
                    />
                  ),
                )}
              </div>
            </SettingSection>

            {/* Question count */}
            <SettingSection
              icon={
                FaQuestionCircle
              }
              title="Number of questions"
              description={`${maximumQuestions} ${settings.difficulty.toLowerCase()} question${
                maximumQuestions === 1
                  ? ""
                  : "s"
              } available.`}
            >
              <div className="grid grid-cols-3 gap-3">
                {questionOptions.map(
                  (count) => (
                    <SelectionButton
                      key={count}
                      active={
                        settings.questionCount ===
                        count
                      }
                      onClick={() =>
                        handleSettingChange(
                          "questionCount",
                          count,
                        )
                      }
                    >
                      {count}
                    </SelectionButton>
                  ),
                )}
              </div>
            </SettingSection>

            {/* Timer */}
            <SettingSection
              icon={FaClock}
              title="Time per question"
              description="Choose how many seconds you have for each question."
            >
              <div className="grid grid-cols-3 gap-3">
                {[10, 15, 30].map(
                  (time) => (
                    <SelectionButton
                      key={time}
                      active={
                        settings.timePerQuestion ===
                        time
                      }
                      onClick={() =>
                        handleSettingChange(
                          "timePerQuestion",
                          time,
                        )
                      }
                    >
                      {time}s
                    </SelectionButton>
                  ),
                )}
              </div>
            </SettingSection>

            {/* Randomization */}
            <SettingSection
              icon={FaRandom}
              title="Randomization"
              description="Change the order each time you play."
            >
              <div className="space-y-3">
                <ToggleSetting
                  label="Shuffle questions"
                  description="Display questions in a random order."
                  checked={
                    settings.shuffleQuestions
                  }
                  onChange={() =>
                    handleSettingChange(
                      "shuffleQuestions",
                      !settings.shuffleQuestions,
                    )
                  }
                />

                <ToggleSetting
                  label="Shuffle answer options"
                  description="Display answer choices in a random order."
                  checked={
                    settings.shuffleOptions
                  }
                  onChange={() =>
                    handleSettingChange(
                      "shuffleOptions",
                      !settings.shuffleOptions,
                    )
                  }
                />
              </div>
            </SettingSection>

            {/* Summary */}
            <div
              className="
                mt-6
                rounded-2xl
                border
                border-cyan-200
                bg-cyan-50
                p-4
                dark:border-cyan-500/20
                dark:bg-cyan-500/10
              "
            >
              <p
                className="
                  text-sm
                  font-bold
                  text-cyan-800
                  dark:text-cyan-300
                "
              >
                Quiz summary
              </p>

              <p
                className="
                  mt-2
                  text-sm
                  leading-6
                  text-cyan-700
                  dark:text-cyan-200
                "
              >
                {
                  settings.questionCount
                }{" "}
                {settings.difficulty.toLowerCase()}{" "}
                question
                {settings.questionCount === 1
                  ? ""
                  : "s"}{" "}
                with{" "}
                {
                  settings.timePerQuestion
                }{" "}
                seconds for each question.
              </p>
            </div>

            {/* Buttons */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={onClose}
                className="
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-100
                  px-5
                  py-3.5
                  font-bold
                  text-slate-700
                  transition
                  hover:bg-slate-200
                  dark:border-white/10
                  dark:bg-white/5
                  dark:text-white
                  dark:hover:bg-white/10
                "
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={
                  handleStartQuiz
                }
                disabled={
                  filteredQuestions.length === 0
                }
                className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-gradient-to-r
                  from-cyan-500
                  to-blue-600
                  px-5
                  py-3.5
                  font-bold
                  text-white
                  shadow-lg
                  shadow-cyan-500/20
                  transition
                  hover:-translate-y-0.5
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                <FaPlay />

                Start quiz
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SettingSection({
  icon: Icon,
  title,
  description,
  children,
}) {
  return (
    <section
      className="
        mt-7
        border-t
        border-slate-200
        pt-6
        dark:border-white/10
      "
    >
      <div className="mb-4 flex items-start gap-3">
        <div
          className="
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-xl
            bg-cyan-100
            text-cyan-600
            dark:bg-cyan-500/10
            dark:text-cyan-400
          "
        >
          <Icon />
        </div>

        <div>
          <h3 className="font-black">
            {title}
          </h3>

          <p
            className="
              mt-1
              text-sm
              leading-5
              text-slate-500
              dark:text-slate-400
            "
          >
            {description}
          </p>
        </div>
      </div>

      {children}
    </section>
  );
}

function DifficultyButton({
  option,
  active,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        rounded-2xl
        border
        p-4
        text-left
        transition-all
        duration-200

        ${
          active
            ? `
              border-cyan-500
              bg-cyan-50
              shadow-lg
              shadow-cyan-500/10
              dark:bg-cyan-500/10
            `
            : `
              border-slate-200
              bg-slate-50
              hover:border-cyan-300
              dark:border-white/10
              dark:bg-white/5
              dark:hover:border-cyan-500/40
            `
        }
      `}
    >
      <div className="flex items-center justify-between gap-3">
        <p
          className={`font-black ${
            active
              ? "text-cyan-700 dark:text-cyan-300"
              : "text-slate-900 dark:text-white"
          }`}
        >
          {option.label}
        </p>

        <span
          className={`h-4 w-4 rounded-full border-4 ${
            active
              ? "border-cyan-500 bg-white dark:bg-slate-900"
              : "border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900"
          }`}
        />
      </div>

      <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
        {option.description}
      </p>
    </button>
  );
}

function SelectionButton({
  active,
  onClick,
  children,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        rounded-xl
        border
        px-4
        py-3
        font-black
        transition

        ${
          active
            ? `
              border-cyan-500
              bg-cyan-500
              text-white
              shadow-lg
              shadow-cyan-500/20
            `
            : `
              border-slate-200
              bg-slate-50
              text-slate-700
              hover:border-cyan-400
              dark:border-white/10
              dark:bg-white/5
              dark:text-slate-200
              dark:hover:border-cyan-500/50
            `
        }
      `}
    >
      {children}
    </button>
  );
}

function ToggleSetting({
  label,
  description,
  checked,
  onChange,
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      className="
        flex
        w-full
        items-center
        justify-between
        gap-4
        rounded-2xl
        border
        border-slate-200
        bg-slate-50
        p-4
        text-left
        transition
        hover:border-cyan-300
        dark:border-white/10
        dark:bg-white/5
        dark:hover:border-cyan-500/40
      "
    >
      <div>
        <p className="font-bold">
          {label}
        </p>

        <p
          className="
            mt-1
            text-xs
            leading-5
            text-slate-500
            dark:text-slate-400
          "
        >
          {description}
        </p>
      </div>

      <span
        className={`
          relative
          h-7
          w-12
          shrink-0
          rounded-full
          transition

          ${
            checked
              ? "bg-cyan-500"
              : "bg-slate-300 dark:bg-slate-700"
          }
        `}
      >
        <span
          className={`
            absolute
            top-1
            h-5
            w-5
            rounded-full
            bg-white
            shadow
            transition-all
            duration-200

            ${
              checked
                ? "left-6"
                : "left-1"
            }
          `}
        />
      </span>
    </button>
  );
}

function getQuestionOptions(
  maximumQuestions,
) {
  if (maximumQuestions <= 3) {
    return Array.from(
      {
        length:
          maximumQuestions,
      },
      (_, index) => index + 1,
    );
  }

  const availableOptions = [
    3,
    5,
    10,
    maximumQuestions,
  ];

  return [
    ...new Set(
      availableOptions.filter(
        (value) =>
          value <= maximumQuestions,
      ),
    ),
  ].slice(0, 3);
}

export default QuizSetupModal;