import { useState } from "react";

import Home from "./pages/Home";
import Quiz from "./pages/Quiz";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import QuizSetupModal from "./components/quiz/QuizSetupModal";

import { questions } from "./data/questions";

import useTheme from "./hooks/useTheme";

function App() {
  const [activeQuiz, setActiveQuiz] =
    useState(null);

  const [setupQuiz, setSetupQuiz] =
    useState(null);

  const [
    historyRefreshKey,
    setHistoryRefreshKey,
  ] = useState(0);

  const {
    darkMode,
    setDarkMode,
  } = useTheme();

  const handleSelectQuiz = (
    quiz,
  ) => {
    setSetupQuiz(quiz);
  };

  const handleCloseSetup = () => {
    setSetupQuiz(null);
  };

  const handleStartQuiz = ({
    quiz,
    settings,
  }) => {
    setActiveQuiz({
      quiz,
      settings,
      mode: "normal",
    });

    setSetupQuiz(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleStartDailyChallenge =
    ({
      quiz,
      settings,
    }) => {
      setActiveQuiz({
        quiz,
        settings,
        mode: "daily",
      });

      setSetupQuiz(null);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    };

  const handleNavbarStart = () => {
    const firstQuiz =
      questions[0];

    if (!firstQuiz) {
      return;
    }

    setSetupQuiz(firstQuiz);
  };

  const handleGoHome = () => {
    setActiveQuiz(null);
    setSetupQuiz(null);

    setHistoryRefreshKey(
      (previous) =>
        previous + 1,
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--page-bg)] text-[var(--text-primary)] transition-colors duration-300">
      {!activeQuiz && (
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onStartQuiz={
            handleNavbarStart
          }
        />
      )}

      {activeQuiz && (
        <div className="fixed right-5 top-5 z-[90]">
          <button
            type="button"
            onClick={() =>
              setDarkMode(
                (previous) =>
                  !previous,
              )
            }
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--panel-bg)] text-lg text-[var(--text-primary)] shadow-[var(--shadow-small)] backdrop-blur-xl"
            aria-label="Toggle theme"
          >
            {darkMode
              ? "☀"
              : "◐"}
          </button>
        </div>
      )}

      <main className="flex-1">
        {activeQuiz ? (
          <Quiz
            quiz={
              activeQuiz.quiz
            }
            settings={
              activeQuiz.settings
            }
            quizMode={
              activeQuiz.mode
            }
            goHome={
              handleGoHome
            }
          />
        ) : (
          <Home
            startQuiz={
              handleSelectQuiz
            }
            startDailyChallenge={
              handleStartDailyChallenge
            }
            historyRefreshKey={
              historyRefreshKey
            }
          />
        )}
      </main>

      {!activeQuiz && <Footer />}

      <QuizSetupModal
        quiz={setupQuiz}
        open={Boolean(setupQuiz)}
        onClose={
          handleCloseSetup
        }
        onStart={
          handleStartQuiz
        }
      />
    </div>
  );
}

export default App;