import { useEffect } from "react";
import Confetti from "react-confetti";

function ResultCard({
  score,
  total,
  restartQuiz,
  goHome,
}) {
  useEffect(() => {
    const best =
      localStorage.getItem("highScore") || 0;

    if (score > best) {
      localStorage.setItem(
        "highScore",
        score
      );
    }
  }, [score]);

  const highScore =
    localStorage.getItem("highScore");

  return (
    <>
      <Confetti />

      <div
        className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-slate-950
        text-white
        px-6
        "
      >
        <div
          className="
          bg-slate-800
          p-10
          rounded-3xl
          text-center
          max-w-md
          w-full
          "
        >
          <h1 className="text-5xl font-bold mb-6">
            🎉 Finished!
          </h1>

          <p className="text-2xl mb-4">
            Score: {score} / {total}
          </p>

          <p className="text-cyan-400 mb-8">
            High Score: {highScore}
          </p>

          <div className="flex gap-4">
            <button
              onClick={restartQuiz}
              className="
              flex-1
              bg-cyan-500
              py-3
              rounded-xl
              "
            >
              Restart
            </button>

            <button
              onClick={goHome}
              className="
              flex-1
              bg-slate-700
              py-3
              rounded-xl
              "
            >
              Home
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ResultCard;