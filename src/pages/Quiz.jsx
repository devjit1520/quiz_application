import { useState } from "react";

import QuestionCard from "../components/quiz/QuestionCard";
import ProgressBar from "../components/quiz/ProgressBar";
import Timer from "../components/quiz/Timer";
import ResultCard from "../components/quiz/ResultCard";

import useTimer from "../hooks/useTimer";

function Quiz({ quiz, goHome }) {
  const [currentQuestion, setCurrentQuestion] =
    useState(0);

  const [score, setScore] =
    useState(0);

  const [selectedAnswer, setSelectedAnswer] =
    useState("");

  const [finished, setFinished] =
    useState(false);

  const totalQuestions =
    quiz.questions.length;

  const nextQuestion = () => {
    if (
      selectedAnswer ===
      quiz.questions[currentQuestion].answer
    ) {
      setScore((prev) => prev + 1);
    }

    if (
      currentQuestion + 1 <
      totalQuestions
    ) {
      setCurrentQuestion(
        currentQuestion + 1
      );

      setSelectedAnswer("");

      resetTimer();
    } else {
      setFinished(true);
    }
  };

  const { timeLeft, resetTimer } =
    useTimer(15, nextQuestion);

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer("");
    setFinished(false);

    resetTimer();
  };

  if (finished) {
    return (
      <ResultCard
        score={score}
        total={totalQuestions}
        restartQuiz={restartQuiz}
        goHome={goHome}
      />
    );
  }

  return (
    <div
      className="
      min-h-screen
      bg-slate-950
      text-white
      p-6
      "
    >
      <div className="max-w-4xl mx-auto">

        <div
          className="
          flex
          justify-between
          items-center
          mb-8
          "
        >
          <h1 className="text-3xl font-bold">
            {quiz.category}
          </h1>

          <Timer timeLeft={timeLeft} />
        </div>

        <ProgressBar
          current={currentQuestion + 1}
          total={totalQuestions}
        />

        <div className="mt-8">

          <QuestionCard
            question={
              quiz.questions[
                currentQuestion
              ]
            }
            selectedAnswer={
              selectedAnswer
            }
            setSelectedAnswer={
              setSelectedAnswer
            }
          />

          <button
            onClick={nextQuestion}
            disabled={!selectedAnswer}
            className="
            mt-8
            bg-cyan-500
            px-8
            py-4
            rounded-2xl
            disabled:opacity-50
            "
          >
            Next Question
          </button>

        </div>

      </div>
    </div>
  );
}

export default Quiz;